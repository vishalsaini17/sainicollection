import Link from "next/link";

/** Two-tone wordmark: the first word dark, the rest in brand blue. */
export function Logo({ dark = false, name = "Saini Collection" }: { dark?: boolean; name?: string }) {
  const [first, ...rest] = name.split(" ");
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label={`${name} home`}>
      <span className="relative grid size-9 place-items-center rounded-lg bg-brand-600 font-display text-lg font-extrabold text-white">
        {first.charAt(0)}
        <span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full bg-signal ring-2 ring-white" />
      </span>
      <span className="font-display text-[15px] font-extrabold uppercase leading-none tracking-tight">
        <span className={dark ? "text-white" : "text-ink-900"}>{first}</span>{" "}
        <span className={dark ? "text-brand-300" : "text-brand-600"}>{rest.join(" ")}</span>
      </span>
    </Link>
  );
}
