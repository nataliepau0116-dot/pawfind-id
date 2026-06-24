import Link from "next/link";
import { AlertTriangle, Edit3, ExternalLink, Plus, ShieldCheck } from "lucide-react";
import { toggleLostAction } from "@/app/actions/pets";
import { Notice } from "@/components/notice";
import { PetPhoto } from "@/components/pet-photo";
import { SubmitButton } from "@/components/submit-button";
import { UniqueIdAutoRefresh } from "@/components/unique-id-auto-refresh";
import { UniqueIdPanel } from "@/components/unique-id-panel";
import { requireUser } from "@/lib/auth";
import { formatPetDescription, getPublicPetUrl, getRequestSiteUrl } from "@/lib/pets";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Pet } from "@/lib/types";
import { getCurrentPetUniqueId, getUniqueIdWindow } from "@/lib/unique-id";

export const dynamic = "force-dynamic";

type DashboardPageProps = {
  searchParams: Promise<{ message?: string }>;
};

export default async function DashboardPage({ searchParams }: DashboardPageProps) {
  const params = await searchParams;
  const user = await requireUser();
  const admin = createAdminClient();
  const siteUrl = await getRequestSiteUrl();
  const now = new Date();
  const { windowEndsAt } = getUniqueIdWindow(now);
  const { data: pets } = await admin
    .from("pets")
    .select("*")
    .eq("owner_id", user.id)
    .order("created_at", { ascending: false })
    .returns<Pet[]>();

  return (
    <section className="container-page py-8 sm:py-10">
      {pets?.length ? <UniqueIdAutoRefresh windowEndsAt={windowEndsAt} /> : null}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-bold uppercase text-teal">Owner dashboard</p>
          <h1 className="mt-2 text-3xl font-black text-ink sm:text-4xl">Your dog profiles</h1>
          <p className="mt-2 max-w-2xl text-ink/62">
            Create public QR pages, keep contact details current, and verify finders with a Unique ID that refreshes every 5 minutes.
          </p>
        </div>
        <Link href="/dashboard/pets/new" className="btn-primary">
          <Plus size={18} aria-hidden />
          Create pet profile
        </Link>
      </div>

      <div className="mt-6 max-w-3xl">
        <Notice message={params.message} />
      </div>

      {!pets?.length ? (
        <div className="panel mt-8 p-8 text-center">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-lg bg-teal/10 text-teal">
            <Plus size={26} aria-hidden />
          </div>
          <h2 className="mt-5 text-2xl font-black text-ink">Add your first dog</h2>
          <p className="mx-auto mt-2 max-w-md text-ink/62">A profile takes a minute and gives you a QR code ready for printing.</p>
          <Link href="/dashboard/pets/new" className="btn-primary mt-6">
            Create profile
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {pets.map((pet) => {
            const publicUrl = getPublicPetUrl(siteUrl, pet.slug);
            const toggleAction = toggleLostAction.bind(null, pet.id);
            const uniqueId = getCurrentPetUniqueId(pet.id, now);

            return (
              <article key={pet.id} className="panel overflow-hidden">
                <div className="grid grid-cols-[112px_1fr] gap-4 p-4 sm:grid-cols-[150px_1fr]">
                  <PetPhoto src={pet.photo_url} name={pet.name} />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <span className={pet.is_lost ? "status-lost" : "status-safe"}>{pet.is_lost ? "Lost" : "Safe"}</span>
                        <h2 className="mt-2 truncate text-2xl font-black text-ink">{pet.name}</h2>
                      </div>
                    </div>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-ink/60">{formatPetDescription(pet) || pet.last_seen_area || "Profile details pending"}</p>
                    <p className="mt-3 break-all rounded-lg bg-mist px-3 py-2 text-xs font-semibold text-ink/60">{publicUrl}</p>
                    <div className="mt-3">
                      <UniqueIdPanel
                        compact
                        code={uniqueId.code}
                        helperText="Ask a finder to read this code aloud. It must match the current public profile and refreshes every 5 minutes."
                      />
                    </div>
                  </div>
                </div>
                <div className="grid gap-2 border-t border-ink/10 p-4 sm:grid-cols-3">
                  <Link href={`/dashboard/pets/${pet.id}/edit`} className="btn-secondary">
                    <Edit3 size={17} aria-hidden />
                    Edit
                  </Link>
                  <Link href={publicUrl} target="_blank" className="btn-secondary">
                    <ExternalLink size={17} aria-hidden />
                    Public page
                  </Link>
                  <form action={toggleAction}>
                    <input type="hidden" name="next_state" value={pet.is_lost ? "safe" : "lost"} />
                    <SubmitButton className={pet.is_lost ? "btn-secondary w-full" : "btn-danger w-full"} pendingText="Updating...">
                      {pet.is_lost ? <ShieldCheck size={17} aria-hidden /> : <AlertTriangle size={17} aria-hidden />}
                      {pet.is_lost ? "Mark safe" : "Mark lost"}
                    </SubmitButton>
                  </form>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
