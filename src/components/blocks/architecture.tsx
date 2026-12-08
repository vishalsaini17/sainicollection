import { Icon } from "../icons";
import { DotList } from "../ui";
import { Section } from "./section";
import type { BlockOf } from "./types";

/** Three-column "inputs → AI core → outputs" diagram on a dark background. */
export function ArchitectureBlock({ block }: { block: BlockOf<"architecture"> }) {
  return (
    <Section background="dark" heading={block.heading}>
      <div className="grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1.2fr_auto_1fr]">
        <Column title={block.inputsTitle} items={block.inputs} />
        <Connector />
        <div className="relative rounded-2xl border border-brand-500/50 bg-brand-600/10 p-6 shadow-[0_0_60px_-15px] shadow-brand-500/60">
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-signal">
            <Icon name="cpu" className="size-4" /> {block.coreTitle}
          </p>
          <div className="mt-5 grid gap-3">
            {block.coreLayers?.map((l, i) => (
              <div key={l.id ?? i} className="rounded-lg border border-white/10 bg-ink-900/70 px-4 py-3">
                <p className="text-sm font-semibold text-white">{l.title}</p>
                {l.detail && <p className="text-xs text-ink-400">{l.detail}</p>}
              </div>
            ))}
          </div>
        </div>
        <Connector />
        <Column title={block.outputsTitle} items={block.outputs} />
      </div>
    </Section>
  );
}

function Column({ title, items }: { title: string; items?: string[] | null }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-ink-800/60 p-6">
      <p className="font-mono text-xs uppercase tracking-widest text-ink-400">{title}</p>
      <DotList dark items={items} className="mt-5" />
    </div>
  );
}

function Connector() {
  return (
    <div className="flex items-center justify-center text-brand-400" aria-hidden="true">
      <Icon name="arrowRight" className="size-6 rotate-90 lg:rotate-0" />
    </div>
  );
}
