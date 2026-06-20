import Link from "next/link";
import { Plus } from "lucide-react";
import { signOutAction } from "@/app/actions/auth";
import { Brand } from "@/components/brand";
import { requireUser } from "@/lib/auth";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  await requireUser();

  return (
    <main className="min-h-screen">
      <header className="border-b border-ink/10 bg-white/90 backdrop-blur">
        <div className="container-page flex flex-wrap items-center justify-between gap-3 py-4">
          <Brand href="/dashboard" />
          <div className="flex items-center gap-2">
            <Link href="/dashboard/pets/new" className="btn-primary">
              <Plus size={18} aria-hidden />
              Add pet
            </Link>
            <form action={signOutAction}>
              <button className="btn-secondary" type="submit">
                Logout
              </button>
            </form>
          </div>
        </div>
      </header>
      {children}
    </main>
  );
}
