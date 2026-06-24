import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BellRing, Dog, PhoneCall, QrCode, ShieldCheck } from "lucide-react";
import { Brand } from "@/components/brand";

const steps = [
  {
    title: "Create a dog profile",
    text: "Add the essentials: photo, owner contact, health notes, and familiar area.",
    icon: Dog
  },
  {
    title: "Print the QR code",
    text: "Use the generated PNG on a collar tag, sticker, or adoption folder.",
    icon: QrCode
  },
  {
    title: "Get contacted fast",
    text: "Finders can WhatsApp or call from the public profile in one tap.",
    icon: PhoneCall
  }
];

export default function HomePage() {
  return (
    <main>
      <header className="container-page flex items-center justify-between py-5">
        <Brand />
        <div className="flex items-center gap-2">
          <Link href="/login" className="btn-secondary hidden sm:inline-flex">
            Login
          </Link>
          <Link href="/signup" className="btn-primary">
            Start free
            <ArrowRight size={18} aria-hidden />
          </Link>
        </div>
      </header>

      <section className="container-page grid gap-10 pb-12 pt-4 md:grid-cols-[1fr_0.86fr] md:items-center md:pb-20 md:pt-10">
        <div>
          <p className="inline-flex rounded-full bg-teal/10 px-3 py-1 text-sm font-bold text-teal">QR pet identity for Southeast Asia</p>
          <h1 className="mt-5 max-w-3xl text-5xl font-black leading-[1.02] text-ink sm:text-6xl">
            PawFind ID
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-ink/68">
Give every pet a public profile with a scannable QR code. When a pet goes missing, switch the profile to an urgent lost-pet page instantly.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href="/signup" className="btn-primary">
              Create your first profile
              <ArrowRight size={18} aria-hidden />
            </Link>
            <Link href="/p/demo-tempura" className="btn-secondary">
              View sample profile
            </Link>
          </div>
          <div className="mt-8 grid gap-3 text-sm font-semibold text-ink/70 sm:grid-cols-3">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck size={18} className="text-leaf" aria-hidden />
              Owner-controlled
            </span>
            <span className="inline-flex items-center gap-2">
              <BellRing size={18} className="text-coral" aria-hidden />
              Lost mode
            </span>
            <span className="inline-flex items-center gap-2">
              <QrCode size={18} className="text-teal" aria-hidden />
              QR download
            </span>
          </div>
        </div>

        <div className="relative">
          <Image
            src="/landing-dog.png"
            alt="Dog wearing a QR identity tag"
            width={960}
            height={960}
            priority
            className="mx-auto aspect-square max-h-[560px] rounded-lg object-cover shadow-soft"
          />
          <div className="absolute bottom-4 left-4 right-4 rounded-lg border border-white/70 bg-white/90 p-4 shadow-soft backdrop-blur">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-black uppercase text-coral">Lost mode ready</p>
                <p className="mt-1 text-lg font-black text-ink">Tempura, Manila</p>
              </div>
              <span className="grid h-14 w-14 place-items-center rounded-lg bg-ink text-white">
                <QrCode size={28} aria-hidden />
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-white py-12">
        <div className="container-page grid gap-4 md:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <article key={step.title} className="rounded-lg border border-ink/10 bg-white p-5">
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-mist text-teal">
                  <Icon size={22} aria-hidden />
                </span>
                <h2 className="mt-5 text-xl font-black text-ink">{step.title}</h2>
                <p className="mt-2 leading-7 text-ink/62">{step.text}</p>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
