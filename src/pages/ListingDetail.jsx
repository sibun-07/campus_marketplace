import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import PrintableNoticeModal from '../components/PrintableNoticeModal';
import SafeMeetupModal from '../components/SafeMeetupModal';
import ReviewModal from '../components/ReviewModal';
import {
  ArrowLeft,
  Printer,
  Share2,
  MapPin,
  Tag,
  GraduationCap,
  Bike,
  ShieldCheck,
  MessageSquare,
  Star,
  Package,
  Loader2,
  CheckCircle2
} from 'lucide-react';
import { toast } from 'sonner';

export default function ListingDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isNoticeOpen, setIsNoticeOpen] = useState(false);
  const [isSafetyOpen, setIsSafetyOpen] = useState(false);
  const [isReviewOpen, setIsReviewOpen] = useState(false);

  useEffect(() => {
    const fetchListing = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('listings')
          .select('*')
          .eq('id', id)
          .single();

        if (error) throw error;
        setListing(data);
      } catch (err) {
        console.error('Error fetching listing:', err);
        toast.error('Listing not found');
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchListing();
  }, [id]);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Listing link copied');
  };

  const handleMessageSeller = () => {
    if (!user) {
      toast.info('Please sign in to message the seller');
      return;
    }
    const sellerId = listing.user_id || listing.seller_id;
    if (sellerId === user.id) {
      toast.info('This is your own listing');
      return;
    }
    navigate(`/chat?listing_id=${listing.id}&recipient_id=${sellerId}`);
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-3 text-zinc-500">
        <Loader2 size={24} className="animate-spin text-emerald-500" />
        <span className="text-xs font-mono uppercase tracking-wider">
          Loading listing details...
        </span>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-lg font-bold text-zinc-100">Listing not found</h2>
        <p className="text-xs text-zinc-400">
          This item may have been sold or removed by the seller.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-xs font-semibold text-zinc-200 hover:bg-zinc-800"
        >
          <ArrowLeft size={14} />
          Back to Marketplace
        </Link>
      </div>
    );
  }

  const isBicycle = (listing.category || '').toLowerCase().includes('bicycle');
  const discount =
    listing.original_price && Number(listing.original_price) > Number(listing.price)
      ? Math.round(((listing.original_price - listing.price) / listing.original_price) * 100)
      : null;

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Top Action Bar */}
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-zinc-100 transition-colors cursor-pointer"
          >
            <ArrowLeft size={15} />
            <span>Back</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsNoticeOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-medium text-zinc-300 transition-colors cursor-pointer"
            >
              <Printer size={14} />
              <span>Print Poster</span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-medium text-zinc-300 transition-colors cursor-pointer"
            >
              <Share2 size={14} />
              <span>Share</span>
            </button>
          </div>
        </div>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Product Image */}
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] w-full rounded-xl bg-zinc-900 border border-zinc-800 overflow-hidden flex items-center justify-center">
              {listing.image_url ? (
                <img
                  src={listing.image_url}
                  alt={listing.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-zinc-600 gap-2 p-8 text-center">
                  <Package size={36} strokeWidth={1.5} />
                  <span className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                    No Photo Provided
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Right: Details & Actions */}
          <div className="lg:col-span-6 space-y-5">
            {/* Metadata Badges */}
            <div className="flex flex-wrap items-center gap-2">
              {listing.category && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300">
                  <Tag size={12} className="text-emerald-400" />
                  {listing.category}
                </span>
              )}

              {listing.location && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300">
                  <MapPin size={12} className="text-emerald-400" />
                  {listing.location}
                </span>
              )}

              {listing.target_semester && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300">
                  <GraduationCap size={12} className="text-zinc-400" />
                  {listing.target_semester}
                </span>
              )}

              {listing.includes_pyq_notes && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-950/60 border border-emerald-800/60 text-xs font-medium text-emerald-400">
                  <CheckCircle2 size={12} />
                  Includes PYQs
                </span>
              )}
            </div>

            {/* Title & Price */}
            <div className="space-y-2">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-50">
                {listing.title}
              </h1>

              <div className="flex items-baseline gap-2.5">
                <span className="text-2xl sm:text-3xl font-bold text-white font-mono-num">
                  ₹{listing.price}
                </span>
                {discount && (
                  <>
                    <span className="text-sm text-zinc-500 line-through font-mono-num">
                      ₹{listing.original_price}
                    </span>
                    <span className="text-xs font-mono font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-800/50 px-2 py-0.5 rounded">
                      -{discount}%
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <h2 className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                Description
              </h2>
              <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 text-sm text-zinc-300 leading-relaxed whitespace-pre-line">
                {listing.description?.trim()
                  ? listing.description
                  : 'No detailed description provided by the seller.'}
              </div>
            </div>

            {/* Bicycle Health & Verification */}
            {isBicycle && (
              <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-3">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-emerald-400">
                  <Bike size={14} />
                  <span>Bicycle Health & Verification</span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800">
                    <span className="block text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                      Tires
                    </span>
                    <span className="text-xs font-medium text-zinc-200 mt-0.5 block">
                      {listing.bike_tires || 'Good / Inflated'}
                    </span>
                  </div>

                  <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800">
                    <span className="block text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                      Brakes
                    </span>
                    <span className="text-xs font-medium text-zinc-200 mt-0.5 block">
                      {listing.bike_brakes || 'Fully Functional'}
                    </span>
                  </div>

                  <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800">
                    <span className="block text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                      Gears
                    </span>
                    <span className="text-xs font-medium text-zinc-200 mt-0.5 block">
                      {listing.bike_gears || 'Smooth Shifting / Non-Gear'}
                    </span>
                  </div>

                  <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800">
                    <span className="block text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                      Lock / Bill
                    </span>
                    <span className="text-xs font-medium text-zinc-200 mt-0.5 block">
                      {listing.has_bill_or_lock ? 'Included' : 'Not Specified'}
                    </span>
                  </div>
                </div>

                {listing.frame_serial && (
                  <div className="pt-1 text-xs text-zinc-400 font-mono">
                    Frame Serial: <span className="text-zinc-200">{listing.frame_serial}</span>
                  </div>
                )}
              </div>
            )}

            {/* Primary Actions */}
            <div className="pt-2 space-y-2.5">
              <button
                type="button"
                onClick={handleMessageSeller}
                className="w-full py-3 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <MessageSquare size={16} />
                <span>Message Seller</span>
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsSafetyOpen(true)}
                  className="py-2.5 px-3 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <ShieldCheck size={14} className="text-emerald-400" />
                  <span>Safe Meetup Spots</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsReviewOpen(true)}
                  className="py-2.5 px-3 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Star size={14} className="text-zinc-400" />
                  <span>Rate Seller</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <PrintableNoticeModal
        isOpen={isNoticeOpen}
        onClose={() => setIsNoticeOpen(false)}
        listing={listing}
      />
      <SafeMeetupModal
        isOpen={isSafetyOpen}
        onClose={() => setIsSafetyOpen(false)}
      />
      <ReviewModal
        isOpen={isReviewOpen}
        onClose={() => setIsReviewOpen(false)}
        sellerId={listing.user_id || listing.seller_id}
        listingId={listing.id}
        sellerName={listing.seller_name || 'this seller'}
      />
    </div>
  );
}