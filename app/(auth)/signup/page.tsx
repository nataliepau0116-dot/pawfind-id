import Link from "next/link";
import { UserPlus } from "lucide-react";
import { signUpAction } from "@/app/actions/auth";
import { Brand } from "@/components/brand";
import { Notice } from "@/components/notice";
import { SubmitButton } from "@/components/submit-button";

type SignupPageProps = {
  searchParams: Promise<{ message?: string }>;
};

export default async function SignupPage({ searchParams }: SignupPageProps) {
  const params = await searchParams;

  return (
    <main className="container-page grid min-h-screen place-items-center py-10">
      <section className="w-full max-w-md">
        <Brand />
        <div className="panel mt-8 p-6">
          <h1 className="text-3xl font-black text-ink">Create your owner account</h1>
          <p className="mt-2 text-ink/62">Start with one dog profile and download the QR code.</p>
          <div className="mt-5">
            <Notice message={params.message} />
          </div>
          <form action={signUpAction} className="mt-6 space-y-5">
            <label className="block">
              <span className="field-label">Email</span>
              <input name="email" type="email" required autoComplete="email" className="field-input" placeholder="you@example.com" />
            </label>
            <label className="block">
              <span className="field-label">Password</span>
              <input name="password" type="password" required autoComplete="new-password" minLength={8} className="field-input" placeholder="Minimum 8 characters" />
            </label>
            <SubmitButton className="btn-primary w-full" pendingText="Creating account...">
              <UserPlus size={18} aria-hidden />
              Sign up
            </SubmitButton>
          </form>
        </div>
        <p className="mt-5 text-center text-sm text-ink/62">
          Already have an account?{" "}
          <Link href="/login" className="font-bold text-teal">
            Login
          </Link>
        </p>
      </section>
    </main>
  );
}
