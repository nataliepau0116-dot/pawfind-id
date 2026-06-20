import Link from "next/link";
import { Brand } from "@/components/brand";

export default function NotFound() {
  return (
    <main className="container-page grid min-h-screen place-items-center py-10">
      <section className="text-center">
        <Brand />
        <h1 className="mt-8 text-4xl font-black text-ink">Profile not found</h1>
        <p className="mt-3 text-ink/62">This QR profile may have moved or has not been created yet.</p>
        <Link href="/" className="btn-primary mt-6">
          Go home
        </Link>
      </section>
    </main>
  );
}
