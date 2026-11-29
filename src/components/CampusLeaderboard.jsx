import { TrendingUp, IndianRupee, MapPin } from 'lucide-react';

export default function CampusLeaderboard({
  listings = [],
  totalItems,
  totalSavings,
  topHotspots
}) {
  const itemCount = totalItems ?? listings.length;

  const calculatedSavings =
    totalSavings ??
    listings.reduce((acc, item) => {
      const orig = Number(item.original_price || 0);
      const curr = Number(item.price || 0);
      return orig > curr ? acc + (orig - curr) : acc;
    }, 0);

  const hotspots =
    topHotspots ??
    (() => {
      const counts = {};
      listings.forEach((item) => {
        if (item.location) {
          const shortLoc = item.location.split(' (')[0];
          counts[shortLoc] = (counts[shortLoc] || 0) + 1;
        }
      });
      return Object.entries(counts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([loc]) => loc);
    })();

  return (
    <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl px-4 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-4">
      {/* Left Metrics */}
      <div className="flex flex-wrap items-center gap-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-zinc-950 border border-zinc-800 text-emerald-400 flex items-center justify-center shrink-0">
            <TrendingUp size={16} />
          </div>
          <div>
            <span className="block text-[10px] font-mono uppercase tracking-wider text-zinc-500">
              Campus Items
            </span>
            <span className="text-sm font-bold text-zinc-100 font-mono-num">
              {itemCount}+ Listed
            </span>
          </div>
        </div>

        <div className="hidden sm:block h-8 w-px bg-zinc-800" />

        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-emerald-950/60 border border-emerald-800/50 text-emerald-400 flex items-center justify-center shrink-0">
            <IndianRupee size={16} />
          </div>
          <div>
            <span className="block text-[10px] font-mono uppercase tracking-wider text-zinc-500">
              Peer Savings
            </span>
            <span className="text-sm font-bold text-emerald-400 font-mono-num">
              ₹{calculatedSavings.toLocaleString('en-IN')}
            </span>
          </div>
        </div>
      </div>

      {/* Right Hotspots */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-zinc-500 mr-1">
          <MapPin size={12} className="text-emerald-500" />
          Top Hotspots:
        </span>
        {hotspots.length > 0 ? (
          hotspots.map((spot) => (
            <span
              key={spot}
              className="px-2.5 py-1 rounded-md bg-zinc-950 border border-zinc-800 text-xs font-medium text-zinc-300"
            >
              {spot}
            </span>
          ))
        ) : (
          <span className="text-xs text-zinc-500 font-mono">
            Campus 3 · KP · QC
          </span>
        )}
      </div>
    </div>
  );
}