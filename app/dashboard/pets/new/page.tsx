import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { createPetAction } from "@/app/actions/pets";
import { Notice } from "@/components/notice";
import { PetForm } from "@/components/pet-form";

type NewPetPageProps = {
  searchParams: Promise<{ message?: string }>;
};

export default async function NewPetPage({ searchParams }: NewPetPageProps) {
  const params = await searchParams;

  return (
    <section className="container-page py-8 sm:py-10">
      <Link href="/dashboard" className="inline-flex items-center gap-2 text-sm font-bold text-ink/62 hover:text-ink">
        <ArrowLeft size={17} aria-hidden />
        Dashboard
      </Link>
      <div className="mt-5 max-w-3xl">
        <p className="text-sm font-bold uppercase text-teal">New profile</p>
        <h1 className="mt-2 text-3xl font-black text-ink sm:text-4xl">Create a public pet profile</h1>
        <p className="mt-2 text-ink/62">The profile URL becomes the destination for the QR code.</p>
      </div>
      <div className="mt-6 max-w-3xl">
        <Notice message={params.message} />
      </div>
      <div className="mt-6 max-w-3xl">
        <PetForm action={createPetAction} />
      </div>
    </section>
  );
}
