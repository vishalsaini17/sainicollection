import { Icon } from "./icons";

/** Decorative hero visual: an AI agent working through a real business task. */
export function AiConsole({ badge }: { badge?: { title?: string | null; subtitle?: string | null } | null }) {
  return (
    <div className="relative">
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-brand-200/60 via-transparent to-signal/20 blur-2xl" />

      <div
        className="relative overflow-hidden rounded-2xl border border-white/10 bg-ink-900 shadow-2xl shadow-brand-900/30"
        role="img"
        aria-label="Example: an AI assistant answering a stock question by searching inventory data and drafting a reorder"
      >
        {/* window chrome */}
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <div className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
          </div>
          <span className="font-mono text-[11px] text-ink-400">
            sc-agent · inventory-assistant
          </span>
          <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase text-emerald-400">
            <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse-dot" />
            live
          </span>
        </div>

        <div className="space-y-4 p-5 text-sm">
          {/* user */}
          <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-brand-600 px-4 py-2.5 text-white">
            Which brake-pad SKUs will run out before Diwali?
          </div>

          {/* tool steps */}
          <div className="space-y-2 rounded-xl border border-white/10 bg-white/[0.03] p-3 font-mono text-[11.5px]">
            <Step done label="search_inventory" detail="1,284 SKUs scanned" />
            <Step done label="forecast_demand" detail="last 24 months of sales" />
            <Step label="draft_purchase_order" detail="awaiting approval" />
          </div>

          {/* answer */}
          <div className="max-w-[92%] rounded-2xl rounded-tl-sm border border-white/10 bg-white/[0.04] px-4 py-3 text-ink-300">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-signal">
              <Icon name="sparkles" className="size-3.5" /> Assistant
            </p>
            <p className="mt-1.5 leading-relaxed">
              <span className="text-white">3 SKUs</span> are projected to stock
              out in 11–18 days. I&apos;ve drafted a reorder for{" "}
              <span className="text-white">420 units</span>. Send it to your
              supplier?
            </p>
            <div className="mt-3 flex gap-2">
              <span className="rounded-md bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white">
                Approve
              </span>
              <span className="rounded-md border border-white/15 px-3 py-1.5 text-xs text-ink-300">
                Review
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* floating stat card (text from Home page → Hero → Floating badge) */}
      {badge?.title && (
      <div className="absolute -bottom-6 -left-4 flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-3 shadow-xl animate-float sm:-left-8">
        <span className="grid size-9 place-items-center rounded-full bg-emerald-50 text-emerald-600">
          <Icon name="check" className="size-4" />
        </span>
        <div>
          <p className="text-sm font-bold text-ink-900">{badge.title}</p>
          {badge.subtitle && <p className="text-xs text-ink-500">{badge.subtitle}</p>}
        </div>
      </div>
      )}

      <div className="absolute -right-3 -top-5 hidden items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold text-ink-700 shadow-lg sm:flex">
        <Icon name="zap" className="size-3.5 text-amber-500" />
        Answer in 2.4s
      </div>
    </div>
  );
}

function Step({ label, detail, done = false }: { label: string; detail: string; done?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      {done ? (
        <span className="grid size-4 place-items-center rounded-full bg-emerald-500/20 text-emerald-400">
          <Icon name="check" className="size-3" />
        </span>
      ) : (
        <span className="size-4 rounded-full border-2 border-signal/40 border-t-signal animate-spin" />
      )}
      <span className="text-brand-300">{label}</span>
      <span className="ml-auto text-ink-500">{detail}</span>
    </div>
  );
}
