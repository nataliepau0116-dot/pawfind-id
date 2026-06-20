import { headers } from "next/headers";
import { getConfiguredSiteUrl } from "@/lib/env";
import type { Pet } from "@/lib/types";

export function normalizeSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 54);
}

export function cleanText(value: FormDataEntryValue | null, maxLength = 240) {
  if (typeof value !== "string") {
    return null;
  }

  const text = value.trim().replace(/\s+/g, " ");
  return text ? text.slice(0, maxLength) : null;
}

export function cleanLongText(value: FormDataEntryValue | null, maxLength = 1000) {
  if (typeof value !== "string") {
    return null;
  }

  const text = value.trim();
  return text ? text.slice(0, maxLength) : null;
}

export function formatPetDescription(pet: Pet) {
  return [pet.breed, pet.color, pet.age].filter(Boolean).join(" • ");
}

export function publicPetPath(slug: string) {
  return `/p/${slug}`;
}

export async function getRequestSiteUrl() {
  const headerStore = await headers();
  const host = headerStore.get("host");

  if (!host) {
    return getConfiguredSiteUrl();
  }

  const protocol = headerStore.get("x-forwarded-proto") ?? "http";
  return `${protocol}://${host}`;
}

export function getPublicPetUrl(siteUrl: string, slug: string) {
  return `${siteUrl.replace(/\/$/, "")}${publicPetPath(slug)}`;
}

export function formatPhoneForWhatsApp(value: string | null) {
  if (!value) {
    return null;
  }

  let digits = value.replace(/\D/g, "");

  if (digits.startsWith("0")) {
    digits = `62${digits.slice(1)}`;
  }

  if (!digits.startsWith("62")) {
    digits = `62${digits}`;
  }

  return digits;
}

export function makeWhatsAppLink(pet: Pick<Pet, "name" | "whatsapp" | "phone" | "is_lost">) {
  const number = formatPhoneForWhatsApp(pet.whatsapp || pet.phone);

  if (!number) {
    return null;
  }

  const message = pet.is_lost
    ? `Halo, saya menemukan ${pet.name}. Saya melihat profil QR PawFind.`
    : `Halo, saya melihat profil QR PawFind untuk ${pet.name}.`;

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
