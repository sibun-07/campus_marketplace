import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import { MessageSquare, ArrowRight, Loader2, ArrowLeft } from 'lucide-react';

export default function Inbox() {
  const { user } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchConversations = async () => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('messages')
          .select('*')
          .or(`sender_id.eq.${user.id},receiver_id.eq.${user.id}`)
          .order('created_at', { ascending: false });

        if (error) throw error;

        const grouped = new Map();
        (data || []).forEach((msg) => {
          const otherId =
            msg.sender_id === user.id ? msg.receiver_id : msg.sender_id;
          const key = `${otherId}_${msg.listing_id || 'general'}`;
          if (!grouped.has(key)) {
            grouped.set(key, {
              key,
              otherId,
              listingId: msg.listing_id,
              lastMessage: msg.content,
              createdAt: msg.created_at
            });
          }
        });

        setConversations(Array.from(grouped.values()));
      } catch (err) {
        console.error('Error loading inbox:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchConversations();
  }, [user]);

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-zinc-50">
              Messages & Offers
            </h1>
            <p className="text-xs text-zinc-400 mt-1">
              Chat with campus buyers and sellers without sharing phone numbers.
            </p>
          </div>

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-medium text-zinc-300 transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Marketplace</span>
          </Link>
        </div>

        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center gap-3 text-zinc-500">
            <Loader2 size={22} className="animate-spin text-emerald-500" />
            <span className="text-xs font-mono uppercase tracking-wider">
              Loading conversations...
            </span>
          </div>
        ) : !user ? (
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl py-16 px-6 text-center space-y-2">
            <h3 className="text-sm font-semibold text-zinc-100">
              Sign in to view your messages
            </h3>
            <p className="text-xs text-zinc-400">
              Your campus offers and meetup chats will appear here.
            </p>
          </div>
        ) : conversations.length === 0 ? (
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl py-16 px-6 text-center space-y-3">
            <div className="w-11 h-11 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-500 flex items-center justify-center mx-auto">
              <MessageSquare size={20} />
            </div>
            <h3 className="text-sm font-semibold text-zinc-100">
              No conversations yet
            </h3>
            <p className="text-xs text-zinc-400 max-w-sm mx-auto">
              Browse campus listings and click "Message Seller" to start a chat.
            </p>
            <div className="pt-2">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white transition-colors"
              >
                <span>Browse Listings</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        ) : (
          <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl divide-y divide-zinc-800 overflow-hidden">
            {conversations.map((conv) => (
              <Link
                key={conv.key}
                to={`/chat?recipient_id=${conv.otherId}${
                  conv.listingId ? `&listing_id=${conv.listingId}` : ''
                }`}
                className="flex items-center justify-between gap-4 p-4 hover:bg-zinc-900 transition-colors"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-zinc-100 truncate">
                      Campus Peer
                    </span>
                    <span className="text-[10px] font-mono text-zinc-500">
                      {conv.createdAt
                        ? new Date(conv.createdAt).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short'
                          })
                        : ''}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 truncate">
                    {conv.lastMessage}
                  </p>
                </div>

                <ArrowRight size={16} className="text-zinc-500 shrink-0" />
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}