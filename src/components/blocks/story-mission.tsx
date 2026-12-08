import Link from "next/link";
import { Icon } from "../icons";
import { Paragraphs, Stat } from "../ui";
import type { BlockOf } from "./types";

/** White "our story" card beside the blue "our mission" card. */
export function StoryMissionBlock({ block }: { block: BlockOf<"storyMission"> }) {
  const { story, mission } = block;
  const stats = story.stats ?? [];

  return (
    <section className="container-page grid gap-6 py-24 lg:grid-cols-2">
      <div className="rounded-3xl border border-line bg-white p-9 shadow-sm">
        <h2 className="text-2xl font-extrabold italic text-brand-600">{story.title}</h2>
        <div className="mt-4 space-y-4">
          <Paragraphs text={story.body} className="leading-relaxed text-ink-500" />
        </div>
        {stats.length > 0 && (
          <dl
            className={`mt-8 grid gap-6 border-t border-line pt-6 ${stats.length === 3 ? "grid-cols-3" : "grid-cols-2"}`}
          >
            {stats.map((s) => (
              <Stat key={s.id ?? s.label} value={s.value} label={s.label} />
            ))}
          </dl>
        )}
        {story.link?.label && story.link.href && (
          <Link
            href={story.link.href}
            className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-800"
          >
            {story.link.label} <Icon name="arrowRight" className="size-4" />
          </Link>
        )}
      </div>

      <div className="relative overflow-hidden rounded-3xl bg-brand-600 p-9 text-white shadow-xl shadow-brand-600/25">
        <div className="absolute -right-16 -top-16 size-64 rounded-full bg-signal/25 blur-3xl" />
        <h2 className="relative text-2xl font-extrabold text-white">{mission.title}</h2>
        {mission.quote && (
          <p className="relative mt-4 text-lg leading-relaxed text-brand-50">&ldquo;{mission.quote}&rdquo;</p>
        )}
        {mission.cards && mission.cards.length > 0 && (
          <div className="relative mt-8 grid gap-4 sm:grid-cols-2">
            {mission.cards.map((c, i) => (
              <div key={c.id ?? i} className="rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur">
                <p className="font-semibold text-white">{c.title}</p>
                {c.body && <p className="mt-1 text-xs text-brand-100">{c.body}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
