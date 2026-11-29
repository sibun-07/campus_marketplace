import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import { X, Star, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export default function ReviewModal({
  isOpen = true,
  onClose,
  sellerId,
  listingId,
  sellerName = 'this student',
  onReviewSubmitted
}) {
  const { user } = useAuth();
  const [rating, setRating] = useState(5);
  const [hovered, setHovered] = useState(0);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Sign in to leave a review');
      return;
    }

    try {
      setLoading(true);
      const { error } = await supabase.from('reviews').insert([
        {
          reviewer_id: user.id,
          seller_id: sellerId,
          listing_id: listingId,
          rating,
          comment: comment.trim()
        }
      ]);

      if (error) throw error;

      toast.success('Review submitted');
      onReviewSubmitted?.();
      onClose?.();
    } catch (err) {
      console.error('Review error:', err);
      toast.error(err.message || 'Could not submit review');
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
              Rate Your Exchange
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              Share your meetup experience with {sellerName}.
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

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Star Selector */}
          <div className="flex flex-col items-center py-3 rounded-lg bg-zinc-950 border border-zinc-800">
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((star) => {
                const active = star <= (hovered || rating);
                return (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHovered(star)}
                    onMouseLeave={() => setHovered(0)}
                    className="p-1 cursor-pointer transition-transform hover:scale-110"
                  >
                    <Star
                      size={26}
                      className={
                        active
                          ? 'fill-emerald-500 text-emerald-500'
                          : 'text-zinc-700'
                      }
                    />
                  </button>
                );
              })}
            </div>
            <span className="mt-2 text-xs font-mono text-zinc-400">
              {rating} / 5 Stars
            </span>
          </div>

          <div className="space-y-1.5">
            <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400">
              Feedback (Optional)
            </label>
            <textarea
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Was the item as described? Punctual meetup?"
              className="w-full px-3.5 py-2 text-sm bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-emerald-600 resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-60 cursor-pointer"
          >
            {loading ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <span>Submit Review</span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}