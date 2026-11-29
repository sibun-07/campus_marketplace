import { X, ShieldCheck, MapPin, CheckCircle2 } from 'lucide-react';

const CCTV_HUBS = [
  {
    name: 'Campus 3 Central Library Plaza',
    detail: 'High footfall, 24/7 security desk & CCTV coverage'
  },
  {
    name: 'Campus 12 Food Court Entrance',
    detail: 'Open public seating, ideal for testing electronics'
  },
  {
    name: 'Campus 6 Sports Complex Gate',
    detail: 'Spacious area for test-riding bicycles'
  },
  {
    name: 'KP / QC Hostel Main Gates',
    detail: 'Warden-monitored entryways during daytime hours'
  }
];

const SAFETY_RULES = [
  'Inspect the item thoroughly before sending any UPI payment.',
  'For bicycles, verify the frame serial number and original bill/lock.',
  'Keep all negotiations inside CampusMarket chat—never share OTPs.',
  'Meet during daylight hours (8 AM – 8 PM) at public campus hubs.'
];

export default function SafeMeetupModal({ isOpen = true, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-zinc-900 border border-zinc-800 rounded-xl p-6 text-zinc-100 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-950/60 border border-emerald-800/60 text-emerald-400 flex items-center justify-center shrink-0">
              <ShieldCheck size={20} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-zinc-50 tracking-tight">
                Safe Meetup Guidelines
              </h2>
              <p className="text-xs text-zinc-400">
                Recommended CCTV-monitored exchange spots at KIIT.
              </p>
            </div>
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

        {/* Verified Hubs */}
        <div className="space-y-2.5 mb-6">
          <h3 className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
            Recommended Campus Hubs
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {CCTV_HUBS.map((hub) => (
              <div
                key={hub.name}
                className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 space-y-1"
              >
                <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-100">
                  <MapPin size={13} className="text-emerald-400 shrink-0" />
                  <span>{hub.name}</span>
                </div>
                <p className="text-[11px] text-zinc-400 leading-relaxed">
                  {hub.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Checklist */}
        <div className="space-y-2.5">
          <h3 className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
            Exchange Checklist
          </h3>
          <ul className="space-y-2">
            {SAFETY_RULES.map((rule) => (
              <li
                key={rule}
                className="flex items-start gap-2.5 text-xs text-zinc-300 leading-relaxed"
              >
                <CheckCircle2
                  size={14}
                  className="text-emerald-500 shrink-0 mt-0.5"
                />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full py-2.5 px-4 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 text-sm font-semibold transition-colors cursor-pointer"
        >
          Got It
        </button>
      </div>
    </div>
  );
}