import Link from "next/link";

export function Brand({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="inline-flex items-center gap-2 font-black text-ink">
      <span className="grid h-9 w-9 place-items-center rounded-lg bg-ink text-sm text-white">PF</span>
      <span className="text-lg">PawFind ID</span>
    </Link>
  );
}
