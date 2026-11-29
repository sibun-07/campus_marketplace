import { Link } from 'react-router-dom';
import { Plus, MessageSquare, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ onOpenSell, onOpenAuth }) {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-40 bg-[#09090B]/90 backdrop-blur-md border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        {/* Brand Wordmark */}
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-md bg-emerald-600 text-white flex items-center justify-center font-mono font-bold text-xs">
            CM
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-bold text-sm tracking-tight text-zinc-100">
              CampusMarket
            </span>
            <span className="hidden sm:inline-block text-[10px] font-mono uppercase tracking-wider text-zinc-400 bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded">
              KIIT
            </span>
          </div>
        </Link>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          {user && (
            <Link
              to="/inbox"
              className="p-2 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 rounded-lg transition-colors"
              title="Messages"
            >
              <MessageSquare size={18} />
            </Link>
          )}

          <button
            type="button"
            onClick={onOpenSell}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white transition-colors cursor-pointer"
          >
            <Plus size={15} />
            <span>List Item</span>
          </button>

          {!user ? (
            <button
              type="button"
              onClick={onOpenAuth}
              className="px-3.5 py-1.5 text-xs font-semibold rounded-lg border border-zinc-700 text-zinc-200 hover:bg-zinc-900 hover:text-white transition-colors cursor-pointer"
            >
              Sign In
            </button>
          ) : (
            <Link
              to="/inbox"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg bg-zinc-900 text-zinc-200 border border-zinc-800 hover:border-zinc-700 transition-colors"
            >
              <Shield size={13} className="text-emerald-500" />
              <span className="max-w-[100px] truncate">
                {user.email?.split('@')[0]}
              </span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}