import { X, Printer, MapPin, Copy } from 'lucide-react';
import { toast } from 'sonner';

export default function PrintableNoticeModal({
  isOpen = true,
  onClose,
  listing
}) {
  if (!isOpen || !listing) return null;

  const listingUrl = `${window.location.origin}/listing/${listing.id}`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(
    listingUrl
  )}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(listingUrl);
    toast.success('Listing link copied');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-xl p-6 text-zinc-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-5 print:hidden">
          <div>
            <h2 className="text-lg font-bold text-zinc-50 tracking-tight">
              Hostel Noticeboard Flyer
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              Print and pin at KP/QC hostel noticeboards.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Printable Sheet Preview (Always White for Clean Printing) */}
        <div className="bg-white text-zinc-950 rounded-lg p-6 border border-zinc-200 space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-200 pb-3">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-700">
              CampusMarket · KIIT
            </span>
            <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
              For Sale
            </span>
          </div>

          <div>
            <h3 className="text-xl font-bold leading-snug text-zinc-950">
              {listing.title}
            </h3>
            <p className="text-xs text-zinc-500 mt-1">
              {listing.category || 'Campus Essential'}
            </p>
          </div>

          <div className="flex items-center justify-between gap-4 pt-2">
            <div className="space-y-1.5">
              <div className="text-2xl font-bold font-mono-num text-zinc-950">
                ₹{listing.price}
              </div>
              {listing.location && (
                <div className="inline-flex items-center gap-1 text-xs text-zinc-600">
                  <MapPin size={12} />
                  <span>{listing.location}</span>
                </div>
              )}
              <p className="text-[11px] text-zinc-500 pt-1">
                Scan QR to view photos &amp; chat securely in-app.
              </p>
            </div>

            <img
              src={qrUrl}
              alt="Listing QR Code"
              className="w-24 h-24 rounded border border-zinc-200 shrink-0"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="mt-5 flex items-center gap-2.5 print:hidden">
          <button
            type="button"
            onClick={handleCopy}
            className="flex-1 py-2.5 px-3 rounded-lg bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <Copy size={14} />
            <span>Copy Link</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="flex-1 py-2.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <Printer size={14} />
            <span>Print Notice</span>
          </button>
        </div>
      </div>
    </div>
  );
}