import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowLeft, HeartPulse, MapPin, Phone, ShieldCheck, Stethoscope } from "lucide-react";
import { Brand } from "@/components/brand";
import { PetPhoto } from "@/components/pet-photo";
import { UniqueIdAutoRefresh } from "@/components/unique-id-auto-refresh";
import { UniqueIdPanel } from "@/components/unique-id-panel";
import { formatPetDescription, makeWhatsAppLink } from "@/lib/pets";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Pet } from "@/lib/types";
import { getCurrentPetUniqueId } from "@/lib/unique-id";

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

  const uniqueId = getCurrentPetUniqueId(pet.id);
  const whatsappLink = makeWhatsAppLink(pet);
  const phone = pet.phone || pet.whatsapp;

  return (
    <main className={pet.is_lost ? "min-h-screen bg-red-50" : "min-h-screen"}>
      <UniqueIdAutoRefresh windowEndsAt={uniqueId.windowEndsAt} />
      <header className="container-page flex items-center justify-between py-5">
        <Brand />
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-ink/60">
          <ArrowLeft size={17} aria-hidden />
          Home
        </Link>
      </header>

      {pet.is_lost ? (
        <LostPetView pet={pet} uniqueId={uniqueId.code} whatsappLink={whatsappLink} phone={phone} />
      ) : (
        <SafePetView pet={pet} uniqueId={uniqueId.code} />
      )}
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

function EmergencyContactDetails({ pet, phone }: { pet: Pet; phone?: string | null }) {
  return (
    <div className="mt-5 grid gap-3 rounded-lg bg-red-50 p-4 sm:grid-cols-2">
      <div>
        <p className="text-xs font-black uppercase text-ink/45">Owner</p>
        <p className="mt-1 text-lg font-black text-ink">{pet.owner_name || "Owner"}</p>
      </div>
      {phone ? (
        <div>
          <p className="text-xs font-black uppercase text-ink/45">Phone</p>
          <p className="mt-1 text-lg font-black text-ink">{phone}</p>
        </div>
      ) : null}
    </div>
  );
}

function PetFacts({ pet, showLastSeen = false }: { pet: Pet; showLastSeen?: boolean }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {formatPetDescription(pet) ? (
        <div className="rounded-lg border border-ink/10 bg-white p-4">
          <p className="text-xs font-black uppercase text-ink/40">Details</p>
          <p className="mt-1 font-semibold text-ink">{formatPetDescription(pet)}</p>
        </div>
      ) : null}
      {showLastSeen && pet.last_seen_area ? (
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

function SafePetView({ pet, uniqueId }: { pet: Pet; uniqueId: string }) {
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
          {pet.about || "This is a verified public pet profile. Contact details are hidden while this dog is marked safe."}
        </p>
        <div className="mt-6">
          <UniqueIdPanel
            code={uniqueId}
            helperText="This code refreshes every 5 minutes. The owner can use it to confirm you are viewing the current public profile."
          />
        </div>
        <div className="mt-6">
          <PetFacts pet={pet} />
        </div>
      </div>
    </section>
  );
}

function LostPetView({ pet, uniqueId, whatsappLink, phone }: { pet: Pet; uniqueId: string; whatsappLink: string | null; phone?: string | null }) {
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
            <EmergencyContactDetails pet={pet} phone={phone} />
            <div className="mt-5">
              <ContactButtons whatsappLink={whatsappLink} phone={phone} urgent />
            </div>
          </div>
          <div className="mt-6">
            <UniqueIdPanel
              code={uniqueId}
              helperText="This code refreshes every 5 minutes. Share it with the owner so they can verify you are viewing the current profile."
            />
          </div>
          <div className="mt-6">
            <PetFacts pet={pet} showLastSeen />
          </div>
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
  const uniqueId = getCurrentPetUniqueId(demoPet.id);

  return (
    <main className="min-h-screen">
      <UniqueIdAutoRefresh windowEndsAt={uniqueId.windowEndsAt} />
      <header className="container-page flex items-center justify-between py-5">
        <Brand />
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-ink/60">
          <ArrowLeft size={17} aria-hidden />
          Home
        </Link>
      </header>
      <SafePetView pet={demoPet} uniqueId={uniqueId.code} />
    </main>
  );
}
