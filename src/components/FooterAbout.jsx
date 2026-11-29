import { Mail, MapPin, ShieldCheck } from 'lucide-react';

export default function FooterAbout() {
  return (
    <footer className="bg-[#09090B] border-t border-zinc-800 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-zinc-800/80">
          {/* Brand & Mission */}
          <div className="md:col-span-8 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-md bg-emerald-600 text-white flex items-center justify-center font-mono font-bold text-xs">
                CM
              </div>
              <span className="font-bold text-base tracking-tight text-zinc-100">
                CampusMarket
              </span>
              <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded">
                KIIT University
              </span>
            </div>

            <p className="text-sm text-zinc-400 max-w-xl leading-relaxed">
              Dedicated peer-to-peer student marketplace for KIIT University. Trade
              second-hand books, calculators, bicycles, and hostel essentials directly
              with batchmates across KP & QC hostels with zero broker commissions.
            </p>

            <div className="inline-flex items-center gap-2 text-xs text-emerald-400 pt-1">
              <ShieldCheck size={14} className="shrink-0" />
              <span>Privacy First: No personal phone numbers are publicly displayed.</span>
            </div>
          </div>

          {/* Contact & Support */}
          <div className="md:col-span-4 md:border-l md:border-zinc-800/80 md:pl-8 space-y-3">
            <h3 className="text-[11px] font-mono font-semibold uppercase tracking-wider text-zinc-500">
              Contact & Support
            </h3>
            <div className="space-y-2.5 text-sm">
              <a
                href="mailto:sks07022007@gmail.com"
                className="flex items-center gap-2.5 text-zinc-300 hover:text-white transition-colors"
              >
                <Mail size={15} className="text-zinc-500 shrink-0" />
                <span>sks07022007@gmail.com</span>
              </a>
              <div className="flex items-center gap-2.5 text-zinc-400">
                <MapPin size={15} className="text-emerald-500 shrink-0" />
                <span>Bhubaneswar, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <p>© 2026 CampusMarket KIIT. Built by students, for students.</p>
          <p className="font-mono text-[11px] text-zinc-500">
            Powered by Supabase & Gemini
          </p>
        </div>
      </div>
    </footer>
  );
}