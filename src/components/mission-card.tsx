/** Blue "Our Mission" card, used on Home and About. Content: About page → mission. */
export function MissionCard({
  mission,
}: {
  mission: { title: string; quote?: string | null; cards?: { id?: string | null; title: string; body?: string | null }[] | null };
}) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-brand-600 p-9 text-white shadow-xl shadow-brand-600/25">
      <div className="absolute -right-16 -top-16 size-64 rounded-full bg-signal/25 blur-3xl" />
      <h2 className="relative text-2xl font-extrabold text-white">{mission.title}</h2>
      {mission.quote && (
        <p className="relative mt-4 text-lg leading-relaxed text-brand-50">&ldquo;{mission.quote}&rdquo;</p>
      )}
      {mission.cards && mission.cards.length > 0 && (
        <div className="relative mt-8 grid gap-4 sm:grid-cols-2">
          {mission.cards.map((c) => (
            <div key={c.id ?? c.title} className="rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur">
              <p className="font-semibold text-white">{c.title}</p>
              {c.body && <p className="mt-1 text-xs text-brand-100">{c.body}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
