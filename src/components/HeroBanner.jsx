import {
  ArrowRight,
  ShieldCheck,
  Clock,
  Bike,
  Ruler,
  BookOpen,
  Flame
} from 'lucide-react';

export default function HeroBanner({
  onOpenSell,
  onOpenDemand,
  onSelectCategory
}) {
  const quickCategories = [
    { label: 'Bicycles', value: 'Bicycles & Mobility', icon: Bike },
    { label: 'Lab Coats & Drafters', value: 'Lab Coats, Drafters & Kits', icon: Ruler },
    { label: 'Handwritten Notes & PYQs', value: 'Textbooks & Notes', icon: BookOpen },
    { label: 'Moving Out Clearance', value: 'Clearance', icon: Flame }
  ];

  return (
    <section className="bg-[#09090B] border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Editorial Headline & Actions */}
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-emerald-950/60 border border-emerald-800/60 text-emerald-400 text-[11px] font-mono uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>KIIT University Peer Exchange</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-50 leading-[1.15]">
              Buy, sell &amp; pass down gear{' '}
              <span className="text-emerald-400">hostel-to-hostel.</span>
            </h1>

            <p className="text-sm text-zinc-400 max-w-xl leading-relaxed">
              Verified student exchanges across KP, QC, and campus hubs. Zero brokers,
              bicycle frame tracking, and direct senior-to-junior pricing.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenSell?.()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Sell an Item</span>
                <ArrowRight size={16} />
              </button>

              <button
                type="button"
                onClick={() => onOpenDemand?.()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800 text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Request Gear</span>
              </button>
            </div>
          </div>

          {/* Right: Compact Trust Rules */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            <div className="p-3.5 rounded-xl bg-zinc-900/70 border border-zinc-800 flex items-start gap-3">
              <div className="p-2 rounded-lg bg-emerald-950/60 border border-emerald-800/50 text-emerald-400 shrink-0">
                <ShieldCheck size={16} />
              </div>
              <div>
                <h3 className="text-xs font-bold text-zinc-100 uppercase tracking-wider">
                  No Public Phone Numbers
                </h3>
                <p className="text-xs text-zinc-400 mt-0.5 leading-relaxed">
                  Chat in-app and meet at verified CCTV campus spots without WhatsApp spam.
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-zinc-900/70 border border-zinc-800 flex items-start gap-3">
              <div className="p-2 rounded-lg bg-zinc-800/80 border border-zinc-700/60 text-zinc-300 shrink-0">
                <Clock size={16} />
              </div>
              <div>
                <h3 className="text-xs font-bold text-zinc-100 uppercase tracking-wider">
                  14-Day Freshness Guarantee
                </h3>
                <p className="text-xs text-zinc-400 mt-0.5 leading-relaxed">
                  Old or already-sold posts expire automatically so only active gear shows up.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Strip: Quick Category Filters */}
        <div className="mt-7 pt-5 border-t border-zinc-800/80 flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 mr-1">
            Quick Filter:
          </span>
          {quickCategories.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => onSelectCategory?.(item.value)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-medium text-zinc-300 transition-colors cursor-pointer"
              >
                <Icon size={13} className="text-emerald-400" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}