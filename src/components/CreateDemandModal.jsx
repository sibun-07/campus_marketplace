import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import { X, AlertCircle, Loader2, Send } from 'lucide-react';
import { toast } from 'sonner';

const CATEGORIES = [
  'Bicycles & Mobility',
  'Textbooks & Notes',
  'Electronics & Calculators',
  'Lab Coats, Drafters & Kits',
  'Hostel & Room Essentials'
];

const SPOTS = [
  'Campus 3 (Library & KSOM)',
  'KP Boys Hostels (KP-6 / 7 / 9)',
  'QC Girls Hostels (QC-2 / 4 / 8)',
  'Campus 6 (Sports Complex & Gym)',
  'Campus 12 (Food Court & Central)'
];

export default function CreateDemandModal({ isOpen = true, onClose, onCreated }) {
  const { user } = useAuth();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [budget, setBudget] = useState('');
  const [location, setLocation] = useState(SPOTS[0]);
  const [isUrgent, setIsUrgent] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please sign in to post a gear request');
      return;
    }

    try {
      setLoading(true);
      const { error } = await supabase.from('demands').insert([
        {
          title: title.trim(),
          category,
          target_budget: Number(budget) || 0,
          location,
          is_urgent: isUrgent,
          user_id: user.id
        }
      ]);

      if (error) throw error;

      toast.success('Gear request posted to campus feed');
      onCreated?.();
      onClose?.();
    } catch (err) {
      console.error('Error posting demand:', err);
      toast.error(err.message || 'Could not post gear request');
    } finally {
      setLoading(false);
    }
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
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <h2 className="text-lg font-bold text-zinc-50 tracking-tight">
              Request Campus Gear
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              Let seniors and hostel peers know what you need.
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

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400">
              Item Needed *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Casio fx-991EX or Engineering Drafter"
              className="w-full px-3.5 py-2 text-sm bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-emerald-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                Target Budget (₹) *
              </label>
              <input
                type="number"
                required
                min="0"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder="500"
                className="w-full px-3.5 py-2 text-sm font-mono-num bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-emerald-600"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-emerald-600"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400">
              Preferred Meetup Spot
            </label>
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-emerald-600"
            >
              {SPOTS.map((spot) => (
                <option key={spot} value={spot}>
                  {spot}
                </option>
              ))}
            </select>
          </div>

          <label className="flex items-center justify-between p-3 rounded-lg bg-zinc-950 border border-zinc-800 cursor-pointer">
            <div className="flex items-center gap-2.5">
              <AlertCircle size={16} className="text-amber-400 shrink-0" />
              <div>
                <span className="block text-xs font-semibold text-zinc-100">
                  Mark as Urgent
                </span>
                <span className="block text-[11px] text-zinc-500">
                  Highlight for exams or immediate lab needs
                </span>
              </div>
            </div>
            <input
              type="checkbox"
              checked={isUrgent}
              onChange={(e) => setIsUrgent(e.target.checked)}
              className="w-4 h-4 accent-emerald-600 rounded"
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-60 cursor-pointer"
          >
            {loading ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <>
                <Send size={15} />
                <span>Post Gear Request</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}