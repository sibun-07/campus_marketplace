import { Link } from 'react-router-dom';
import { MapPin, Share2, Package, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

export default function ListingCard({ listing }) {
  const handleShare = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const url = `${window.location.origin}/listing/${listing.id}`;
    navigator.clipboard.writeText(url);
    toast.success('Listing link copied');
  };

  const discount =
    listing.original_price && Number(listing.original_price) > Number(listing.price)
      ? Math.round(((listing.original_price - listing.price) / listing.original_price) * 100)
      : null;

  return (
    <Link
      to={`/listing/${listing.id}`}
      className="group flex flex-col bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden hover:border-zinc-600 transition-colors duration-150"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] w-full bg-zinc-950 border-b border-zinc-800 overflow-hidden">
        {listing.image_url ? (
          <img
            src={listing.image_url}
            alt={listing.title}
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-zinc-600 gap-1.5">
            <Package size={24} strokeWidth={1.5} />
            <span className="text-[11px] font-mono uppercase tracking-wider">No Image</span>
          </div>
        )}

        {listing.is_clearance && (
          <span className="absolute top-2.5 left-2.5 px-2 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-wider bg-zinc-950/90 border border-zinc-700 text-zinc-100 rounded">
            Clearance
          </span>
        )}

        <button
          type="button"
          onClick={handleShare}
          aria-label="Share listing"
          className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-zinc-950/80 backdrop-blur-sm border border-zinc-700 text-zinc-300 hover:text-white hover:bg-zinc-900 transition opacity-0 group-hover:opacity-100 focus:opacity-100 cursor-pointer"
        >
          <Share2 size={14} />
        </button>
      </div>

      {/* Card Body */}
      <div className="p-3.5 flex flex-col flex-1 justify-between gap-3">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[11px] font-medium text-zinc-400 truncate">
              {listing.category || 'General'}
            </span>
            {listing.includes_pyq_notes && (
              <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-400 bg-emerald-950/60 border border-emerald-800/50 px-1.5 py-0.5 rounded">
                <CheckCircle2 size={10} /> PYQs
              </span>
            )}
          </div>

          <h3 className="text-sm font-semibold text-zinc-100 line-clamp-1 group-hover:text-emerald-400 transition-colors">
            {listing.title}
          </h3>
        </div>

        {/* Footer: Price & Hotspot */}
        <div className="pt-2.5 border-t border-zinc-800/80 flex items-end justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-bold text-white font-mono-num">
                ₹{listing.price}
              </span>
              {discount && (
                <span className="text-xs text-zinc-500 line-through font-mono-num">
                  ₹{listing.original_price}
                </span>
              )}
            </div>
            {listing.location && (
              <div className="flex items-center gap-1 text-[11px] text-zinc-400 mt-0.5">
                <MapPin size={11} className="shrink-0 text-zinc-500" />
                <span className="truncate max-w-[140px]">{listing.location}</span>
              </div>
            )}
          </div>

          {discount && (
            <span className="text-[10px] font-mono font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-800/50 px-1.5 py-0.5 rounded">
              -{discount}%
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}