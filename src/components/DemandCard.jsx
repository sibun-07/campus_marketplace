import { useNavigate } from 'react-router-dom';
import { MapPin, Users, MessageSquare, Share2, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function DemandCard({ demand, onUpvote }) {
  const navigate = useNavigate();

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Request link copied');
  };

  const handleRespond = () => {
    if (demand.user_id || demand.requester_id) {
      navigate(`/chat?recipient_id=${demand.user_id || demand.requester_id}`);
    } else {
      toast.info('Sign in to message this student');
    }
  };

  const budget = demand.target_budget ?? demand.budget ?? demand.price ?? 0;
  const wantsCount = demand.upvotes ?? demand.want_count ?? 1;

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex flex-col justify-between gap-4 hover:border-zinc-700 transition-colors">
      {/* Top Row: Category & Urgency */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-zinc-400 bg-zinc-950 border border-zinc-800 px-2 py-0.5 rounded">
            {demand.category || 'General'}
          </span>

          {(demand.is_urgent || demand.urgent) && (
            <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold uppercase tracking-wider text-amber-400 bg-amber-950/50 border border-amber-800/50 px-2 py-0.5 rounded">
              <AlertCircle size={11} />
              Urgent
            </span>
          )}
        </div>

        <h3 className="text-base font-semibold text-zinc-100 leading-snug">
          {demand.title}
        </h3>

        {/* Location & Upvote Chips */}
        <div className="flex flex-wrap items-center gap-2 pt-0.5">
          {demand.location && (
            <span className="inline-flex items-center gap-1 text-xs text-emerald-400 bg-emerald-950/50 border border-emerald-800/50 px-2.5 py-1 rounded-md">
              <MapPin size={12} />
              {demand.location}
            </span>
          )}

          <button
            type="button"
            onClick={() => onUpvote?.(demand.id)}
            className="inline-flex items-center gap-1.5 text-xs text-zinc-300 bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 px-2.5 py-1 rounded-md transition-colors cursor-pointer"
          >
            <Users size={12} className="text-zinc-500" />
            <span>{wantsCount} wants this</span>
            <span className="text-emerald-400 font-mono font-semibold">+1</span>
          </button>
        </div>
      </div>

      {/* Footer: Budget & Actions */}
      <div className="pt-3 border-t border-zinc-800/80 flex items-end justify-between gap-3">
        <div>
          <span className="block text-[10px] font-mono uppercase tracking-wider text-zinc-500">
            Target Budget
          </span>
          <span className="text-lg font-bold text-white font-mono-num">
            ₹{budget}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleShare}
            aria-label="Share request"
            className="p-2 rounded-lg bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-zinc-100 transition-colors cursor-pointer"
          >
            <Share2 size={15} />
          </button>

          <button
            type="button"
            onClick={handleRespond}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            <MessageSquare size={14} />
            <span>I Have This</span>
          </button>
        </div>
      </div>
    </div>
  );
}