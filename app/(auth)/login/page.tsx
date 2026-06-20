import Link from "next/link";
import { LogIn } from "lucide-react";
import { signInAction } from "@/app/actions/auth";
import { Brand } from "@/components/brand";
import { Notice } from "@/components/notice";
import { SubmitButton } from "@/components/submit-button";

type LoginPageProps = {
  searchParams: Promise<{ message?: string }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;

  return (
    <main className="container-page grid min-h-screen place-items-center py-10">
      <section className="w-full max-w-md">
        <Brand />
        <div className="panel mt-8 p-6">
          <h1 className="text-3xl font-black text-ink">Welcome back</h1>
          <p className="mt-2 text-ink/62">Manage pet profiles, QR codes, and lost status.</p>
          <div className="mt-5">
            <Notice message={params.message} />
          </div>
          <form action={signInAction} className="mt-6 space-y-5">
            <label className="block">
              <span className="field-label">Email</span>
              <input name="email" type="email" required autoComplete="email" className="field-input" placeholder="you@example.com" />
            </label>
            <label className="block">
              <span className="field-label">Password</span>
              <input name="password" type="password" required autoComplete="current-password" className="field-input" placeholder="Minimum 8 characters" />
            </label>
            <SubmitButton className="btn-primary w-full" pendingText="Signing in...">
              <LogIn size={18} aria-hidden />
              Login
            </SubmitButton>
          </form>
        </div>
        <p className="mt-5 text-center text-sm text-ink/62">
          New to PawFind ID?{" "}
          <Link href="/signup" className="font-bold text-teal">
            Create an account
          </Link>
        </p>
      </section>
    </main>
  );
}
