import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowLeft, HeartPulse, MapPin, Phone, ShieldCheck, Stethoscope } from "lucide-react";
import { Brand } from "@/components/brand";
import { PetPhoto } from "@/components/pet-photo";
import { formatPetDescription, makeWhatsAppLink } from "@/lib/pets";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Pet } from "@/lib/types";

export const dynamic = "force-dynamic";

type PublicPetPageProps = {
  params: Promise<{ slug: string }>;
};

async function getPet(slug: string) {
  const admin = createAdminClient();
  const { data } = await admin.from("pets").select("*").eq("slug", slug).single<Pet>();
  return data;
}

export async function generateMetadata({ params }: PublicPetPageProps): Promise<Metadata> {
  const { slug } = await params;

  if (slug === "demo-milo") {
    return {
      title: "Milo's pet profile",
      description: "Sample public QR profile for PawFind ID."
    };
  }

  const pet = await getPet(slug);

  if (!pet) {
    return {
      title: "Pet not found"
    };
  }

  return {
    title: pet.is_lost ? `LOST: ${pet.name}` : `${pet.name}'s pet profile`,
    description: pet.is_lost
      ? `${pet.name} is marked lost. Contact the owner if found.`
      : `Public QR profile for ${pet.name}.`
  };
}

export default async function PublicPetPage({ params }: PublicPetPageProps) {
  const { slug } = await params;

  if (slug === "demo-milo") {
    return <DemoPetPage />;
  }

  const pet = await getPet(slug);

  if (!pet) {
    notFound();
  }

  const whatsappLink = makeWhatsAppLink(pet);
  const phone = pet.phone || pet.whatsapp;

  return (
    <main className={pet.is_lost ? "min-h-screen bg-red-50" : "min-h-screen"}>
      <header className="container-page flex items-center justify-between py-5">
        <Brand />
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-ink/60">
          <ArrowLeft size={17} aria-hidden />
          Home
        </Link>
      </header>

      {pet.is_lost ? <LostPetView pet={pet} whatsappLink={whatsappLink} phone={phone} /> : <SafePetView pet={pet} whatsappLink={whatsappLink} phone={phone} />}
    </main>
  );
}

function ContactButtons({ whatsappLink, phone, urgent = false }: { whatsappLink: string | null; phone?: string | null; urgent?: boolean }) {
  const callablePhone = phone ? phone.replace(/[^\d+]/g, "") : null;

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {whatsappLink ? (
        <Link href={whatsappLink} className={urgent ? "btn-danger" : "btn-primary"} target="_blank">
          <Phone size={18} aria-hidden />
          WhatsApp owner
        </Link>
      ) : null}
      {callablePhone ? (
        <Link href={`tel:${callablePhone}`} className="btn-secondary">
          <Phone size={18} aria-hidden />
          Call owner
        </Link>
      ) : null}
    </div>
  );
}

function PetFacts({ pet }: { pet: Pet }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {formatPetDescription(pet) ? (
        <div className="rounded-lg border border-ink/10 bg-white p-4">
          <p className="text-xs font-black uppercase text-ink/40">Details</p>
          <p className="mt-1 font-semibold text-ink">{formatPetDescription(pet)}</p>
        </div>
      ) : null}
      {pet.last_seen_area ? (
        <div className="rounded-lg border border-ink/10 bg-white p-4">
          <p className="inline-flex items-center gap-2 text-xs font-black uppercase text-ink/40">
            <MapPin size={15} aria-hidden />
            Area
          </p>
          <p className="mt-1 font-semibold text-ink">{pet.last_seen_area}</p>
        </div>
      ) : null}
      {pet.medical_notes ? (
        <div className="rounded-lg border border-ink/10 bg-white p-4 sm:col-span-2">
          <p className="inline-flex items-center gap-2 text-xs font-black uppercase text-ink/40">
            <Stethoscope size={15} aria-hidden />
            Medical notes
          </p>
          <p className="mt-1 leading-7 text-ink/72">{pet.medical_notes}</p>
        </div>
      ) : null}
    </div>
  );
}

function SafePetView({ pet, whatsappLink, phone }: { pet: Pet; whatsappLink: string | null; phone?: string | null }) {
  return (
    <section className="container-page grid gap-8 pb-12 md:grid-cols-[0.9fr_1.1fr] md:items-start">
      <PetPhoto src={pet.photo_url} name={pet.name} priority />
      <div>
        <p className="status-safe">
          <ShieldCheck size={15} className="mr-2" aria-hidden />
          Safe profile
        </p>
        <h1 className="mt-4 text-5xl font-black leading-tight text-ink">{pet.name}</h1>
        <p className="mt-3 text-lg leading-8 text-ink/68">
          {pet.about || "This is a verified public pet profile. Please contact the owner if this dog needs help."}
        </p>
        <div className="mt-6">
          <ContactButtons whatsappLink={whatsappLink} phone={phone} />
        </div>
        <div className="mt-6">
          <PetFacts pet={pet} />
        </div>
        {pet.owner_name ? <p className="mt-5 text-sm font-semibold text-ink/50">Owner: {pet.owner_name}</p> : null}
      </div>
    </section>
  );
}

function LostPetView({ pet, whatsappLink, phone }: { pet: Pet; whatsappLink: string | null; phone?: string | null }) {
  return (
    <section className="container-page pb-12">
      <div className="rounded-lg border-2 border-coral bg-white p-4 shadow-soft sm:p-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-lg bg-coral text-white">
            <AlertTriangle size={26} aria-hidden />
          </span>
          <div>
            <p className="text-sm font-black uppercase text-coral">Lost dog</p>
            <h1 className="text-4xl font-black text-ink sm:text-5xl">{pet.name} is missing</h1>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-start">
        <PetPhoto src={pet.photo_url} name={pet.name} priority />
        <div>
          <div className="rounded-lg border border-coral/30 bg-white p-5">
            <p className="inline-flex items-center gap-2 text-sm font-black uppercase text-coral">
              <HeartPulse size={18} aria-hidden />
              Please contact owner now
            </p>
            <p className="mt-3 text-lg leading-8 text-ink/72">
              {pet.lost_message || "Please keep this dog safe and contact the owner immediately. Do not chase if the dog looks scared."}
            </p>
            <div className="mt-5">
              <ContactButtons whatsappLink={whatsappLink} phone={phone} urgent />
            </div>
          </div>
          <div className="mt-6">
            <PetFacts pet={pet} />
          </div>
          {pet.owner_name ? <p className="mt-5 text-sm font-semibold text-ink/50">Owner: {pet.owner_name}</p> : null}
        </div>
      </div>
    </section>
  );
}

function DemoPetPage() {
  const demoPet: Pet = {
    id: "demo",
    owner_id: "demo",
    name: "Milo",
    slug: "demo-milo",
    photo_url: "/landing-dog.png",
    breed: "Mixed breed",
    sex: "Male",
    age: "3 years",
    color: "Tan with white chest",
    last_seen_area: "Kemang, South Jakarta",
    about: "Milo is friendly and wears a QR identity tag on his collar.",
    medical_notes: "No urgent medical notes.",
    owner_name: "Demo owner",
    whatsapp: "081234567890",
    phone: "081234567890",
    is_lost: false,
    lost_message: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };

  return (
    <main className="min-h-screen">
      <header className="container-page flex items-center justify-between py-5">
        <Brand />
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-ink/60">
          <ArrowLeft size={17} aria-hidden />
          Home
        </Link>
      </header>
      <SafePetView pet={demoPet} whatsappLink={makeWhatsAppLink(demoPet)} phone={demoPet.phone} />
    </main>
  );
}
