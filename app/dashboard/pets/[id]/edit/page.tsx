import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { updatePetAction } from "@/app/actions/pets";
import { Notice } from "@/components/notice";
import { PetForm } from "@/components/pet-form";
import { QrCodeCard } from "@/components/qr-code-card";
import { requireUser } from "@/lib/auth";
import { getPublicPetUrl, getRequestSiteUrl } from "@/lib/pets";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Pet } from "@/lib/types";

export const dynamic = "force-dynamic";

type EditPetPageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ message?: string }>;
};

export default async function EditPetPage({ params, searchParams }: EditPetPageProps) {
  const user = await requireUser();
  const { id } = await params;
  const query = await searchParams;
  const admin = createAdminClient();
  const { data: pet } = await admin.from("pets").select("*").eq("id", id).single<Pet>();

  if (!pet || pet.owner_id !== user.id) {
    notFound();
  }

  const siteUrl = await getRequestSiteUrl();
  const publicUrl = getPublicPetUrl(siteUrl, pet.slug);
  const action = updatePetAction.bind(null, pet.id);

  return (
    <section className="container-page py-8 sm:py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-sm font-bold text-ink/62 hover:text-ink">
          <ArrowLeft size={17} aria-hidden />
          Dashboard
        </Link>
        <Link href={publicUrl} target="_blank" className="btn-secondary">
          <ExternalLink size={17} aria-hidden />
          View public page
        </Link>
      </div>

      <div className="mt-5 max-w-3xl">
        <p className={pet.is_lost ? "status-lost" : "status-safe"}>{pet.is_lost ? "Lost mode active" : "Safe profile"}</p>
        <h1 className="mt-3 text-3xl font-black text-ink sm:text-4xl">Edit {pet.name}</h1>
        <p className="mt-2 text-ink/62">Changes publish to the QR profile immediately.</p>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
        <div className="space-y-6">
          <Notice message={query.message} />
          <PetForm pet={pet} action={action} />
        </div>
        <div className="lg:sticky lg:top-6">
          <QrCodeCard petName={pet.name} publicUrl={publicUrl} />
        </div>
      </div>
    </section>
  );
}
