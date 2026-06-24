"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { cleanLongText, cleanText, normalizeSlug, publicPetPath } from "@/lib/pets";
import type { Pet } from "@/lib/types";

type PetFormFields =
  | {
      ok: true;
      name: string;
      wantedSlug: string;
      photo_url: string | null;
      breed: string | null;
      sex: string | null;
      age: string | null;
      color: string | null;
      last_seen_area: string | null;
      about: string | null;
      medical_notes: string | null;
      owner_name: string | null;
      whatsapp: string | null;
      phone: string | null;
      is_lost: boolean;
      lost_message: string | null;
    }
  | {
      ok: false;
      error: string;
    };

function readPetForm(formData: FormData): PetFormFields {
  const name = cleanText(formData.get("name"), 90);
  const wantedSlug = normalizeSlug(String(formData.get("slug") ?? name ?? ""));
  const ownerName = cleanText(formData.get("owner_name"), 120);
  const whatsapp = cleanText(formData.get("whatsapp"), 40);
  const phone = cleanText(formData.get("phone"), 40);

  if (!name) {
    return { ok: false, error: "Pet name is required." };
  }

  if (!wantedSlug || wantedSlug.length < 3) {
    return { ok: false, error: "Choose a URL slug with at least 3 letters or numbers." };
  }

  if (!ownerName) {
    return { ok: false, error: "Add an owner name for emergency contact in lost mode." };
  }

  if (!whatsapp && !phone) {
    return { ok: false, error: "Add a WhatsApp number or phone number so finders can reach you." };
  }

  return {
    ok: true,
    name,
    wantedSlug,
    photo_url: cleanText(formData.get("photo_url"), 600),
    breed: cleanText(formData.get("breed"), 120),
    sex: cleanText(formData.get("sex"), 40),
    age: cleanText(formData.get("age"), 80),
    color: cleanText(formData.get("color"), 120),
    last_seen_area: cleanText(formData.get("last_seen_area"), 160),
    about: cleanLongText(formData.get("about"), 1200),
    medical_notes: cleanLongText(formData.get("medical_notes"), 800),
    owner_name: ownerName,
    whatsapp,
    phone,
    is_lost: formData.get("is_lost") === "on",
    lost_message: cleanLongText(formData.get("lost_message"), 900)
  };
}

async function createUniqueSlug(baseSlug: string, existingPetId?: string) {
  const admin = createAdminClient();
  let candidate = baseSlug;
  let suffix = 2;

  while (suffix < 50) {
    const query = admin.from("pets").select("id").eq("slug", candidate).maybeSingle();
    const { data, error } = await query;

    if (error) {
      throw new Error(error.message);
    }

    if (!data || data.id === existingPetId) {
      return candidate;
    }

    candidate = `${baseSlug.slice(0, 48)}-${suffix}`;
    suffix += 1;
  }

  throw new Error("Could not create a unique public URL. Try a more specific slug.");
}

export async function createPetAction(formData: FormData) {
  const user = await requireUser();
  const fields = readPetForm(formData);

  if (!fields.ok) {
    redirect(`/dashboard/pets/new?message=${encodeURIComponent(fields.error)}`);
  }

  const admin = createAdminClient();
  const slug = await createUniqueSlug(fields.wantedSlug);
  const { data, error } = await admin
    .from("pets")
    .insert({
      owner_id: user.id,
      slug,
      name: fields.name,
      photo_url: fields.photo_url,
      breed: fields.breed,
      sex: fields.sex,
      age: fields.age,
      color: fields.color,
      last_seen_area: fields.last_seen_area,
      about: fields.about,
      medical_notes: fields.medical_notes,
      owner_name: fields.owner_name,
      whatsapp: fields.whatsapp,
      phone: fields.phone,
      is_lost: fields.is_lost,
      lost_message: fields.lost_message
    })
    .select("id, slug")
    .single();

  if (error || !data) {
    redirect(`/dashboard/pets/new?message=${encodeURIComponent(error?.message ?? "Unable to create pet.")}`);
  }

  revalidatePath("/dashboard");
  revalidatePath(publicPetPath(data.slug));
  redirect(`/dashboard/pets/${data.id}/edit?message=Pet profile created.`);
}

export async function updatePetAction(petId: string, formData: FormData) {
  const user = await requireUser();
  const fields = readPetForm(formData);

  if (!fields.ok) {
    redirect(`/dashboard/pets/${petId}/edit?message=${encodeURIComponent(fields.error)}`);
  }

  const admin = createAdminClient();
  const { data: existing, error: existingError } = await admin
    .from("pets")
    .select("id, owner_id, slug")
    .eq("id", petId)
    .single<Pick<Pet, "id" | "owner_id" | "slug">>();

  if (existingError || !existing || existing.owner_id !== user.id) {
    redirect("/dashboard");
  }

  const slug = await createUniqueSlug(fields.wantedSlug, petId);
  const { error } = await admin
    .from("pets")
    .update({
      slug,
      name: fields.name,
      photo_url: fields.photo_url,
      breed: fields.breed,
      sex: fields.sex,
      age: fields.age,
      color: fields.color,
      last_seen_area: fields.last_seen_area,
      about: fields.about,
      medical_notes: fields.medical_notes,
      owner_name: fields.owner_name,
      whatsapp: fields.whatsapp,
      phone: fields.phone,
      is_lost: fields.is_lost,
      lost_message: fields.lost_message,
      updated_at: new Date().toISOString()
    })
    .eq("id", petId);

  if (error) {
    redirect(`/dashboard/pets/${petId}/edit?message=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/dashboard");
  revalidatePath(publicPetPath(existing.slug));
  revalidatePath(publicPetPath(slug));
  redirect(`/dashboard/pets/${petId}/edit?message=Pet profile saved.`);
}

export async function toggleLostAction(petId: string, formData: FormData) {
  const user = await requireUser();
  const nextState = formData.get("next_state") === "lost";
  const admin = createAdminClient();
  const { data: pet, error: petError } = await admin
    .from("pets")
    .select("id, owner_id, slug")
    .eq("id", petId)
    .single<Pick<Pet, "id" | "owner_id" | "slug">>();

  if (petError || !pet || pet.owner_id !== user.id) {
    redirect("/dashboard");
  }

  const { error } = await admin
    .from("pets")
    .update({
      is_lost: nextState,
      updated_at: new Date().toISOString()
    })
    .eq("id", petId);

  if (error) {
    redirect(`/dashboard?message=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/dashboard");
  revalidatePath(publicPetPath(pet.slug));
}
