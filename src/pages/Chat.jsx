import { useEffect, useRef, useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import {
  ArrowLeft,
  Send,
  ShieldCheck,
  Loader2,
  Package,
  MessageSquare
} from 'lucide-react';
import { toast } from 'sonner';

export default function Chat() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const recipientId = searchParams.get('recipient_id');
  const listingId = searchParams.get('listing_id');

  const [messages, setMessages] = useState([]);
  const [listing, setListing] = useState(null);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(Boolean(user && recipientId));
  const [sending, setSending] = useState(false);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (!user || !recipientId) return;

    const fetchChatData = async () => {
      try {
        setLoading(true);

        if (listingId) {
          const { data: listingData } = await supabase
            .from('listings')
            .select('id, title, price, image_url, location')
            .eq('id', listingId)
            .single();

          if (listingData) setListing(listingData);
        }

        let query = supabase
          .from('messages')
          .select('*')
          .or(
            `and(sender_id.eq.${user.id},receiver_id.eq.${recipientId}),and(sender_id.eq.${recipientId},receiver_id.eq.${user.id})`
          )
          .order('created_at', { ascending: true });

        if (listingId) {
          query = query.eq('listing_id', listingId);
        }

        const { data, error } = await query;
        if (error) throw error;
        setMessages(data || []);
      } catch (err) {
        console.error('Error loading chat:', err);
        toast.error('Could not load messages');
      } finally {
        setLoading(false);
      }
    };

    fetchChatData();

    const channel = supabase
      .channel(`chat-${user.id}-${recipientId}-${listingId || 'general'}`)
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'messages' },
        (payload) => {
          const msg = payload.new;
          const isBetweenUsers =
            (msg.sender_id === user.id && msg.receiver_id === recipientId) ||
            (msg.sender_id === recipientId && msg.receiver_id === user.id);

          const matchesListing = !listingId || String(msg.listing_id) === String(listingId);

          if (isBetweenUsers && matchesListing) {
            setMessages((prev) =>
              prev.some((m) => m.id === msg.id) ? prev : [...prev, msg]
            );
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user, recipientId, listingId]);

  const handleSend = async (e) => {
    e.preventDefault();
    const content = newMessage.trim();
    if (!content || !user || !recipientId) return;

    try {
      setSending(true);
      const payload = {
        sender_id: user.id,
        receiver_id: recipientId,
        content,
        ...(listingId ? { listing_id: listingId } : {})
      };

      const { data, error } = await supabase
        .from('messages')
        .insert([payload])
        .select()
        .single();

      if (error) throw error;

      if (data) {
        setMessages((prev) =>
          prev.some((m) => m.id === data.id) ? prev : [...prev, data]
        );
      }
      setNewMessage('');
    } catch (err) {
      console.error('Error sending message:', err);
      toast.error(err.message || 'Failed to send message');
    } finally {
      setSending(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-[70vh] bg-[#09090B] flex flex-col items-center justify-center px-4 text-center space-y-3">
        <h2 className="text-base font-semibold text-zinc-100">
          Sign in to access campus chat
        </h2>
        <p className="text-xs text-zinc-400">
          Coordinate meetups safely without exposing your phone number.
        </p>
        <Link
          to="/"
          className="px-4 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-xs font-semibold text-zinc-200 hover:bg-zinc-800"
        >
          Back to Marketplace
        </Link>
      </div>
    );
  }

  if (!recipientId) {
    return (
      <div className="min-h-[70vh] bg-[#09090B] flex flex-col items-center justify-center px-4 text-center space-y-3">
        <h2 className="text-base font-semibold text-zinc-100">
          No conversation selected
        </h2>
        <Link
          to="/inbox"
          className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white"
        >
          Go to Inbox
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-3.5rem)] bg-[#09090B] text-zinc-100 flex flex-col">
      <div className="max-w-3xl w-full mx-auto px-4 sm:px-6 py-4 flex flex-col flex-1">
        {/* Chat Header */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-t-xl px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => navigate('/inbox')}
              aria-label="Back to inbox"
              className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              <ArrowLeft size={16} />
            </button>

            <div className="min-w-0">
              <h1 className="text-sm font-semibold text-zinc-100 truncate">
                Campus Peer Chat
              </h1>
              <div className="flex items-center gap-1.5 text-[11px] text-emerald-400">
                <ShieldCheck size={12} />
                <span>Private in-app chat</span>
              </div>
            </div>
          </div>

          {listing && (
            <Link
              to={`/listing/${listing.id}`}
              className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 hover:border-zinc-700 transition-colors max-w-[200px]"
            >
              {listing.image_url ? (
                <img
                  src={listing.image_url}
                  alt={listing.title}
                  className="w-7 h-7 rounded object-cover shrink-0"
                />
              ) : (
                <div className="w-7 h-7 rounded bg-zinc-900 flex items-center justify-center text-zinc-500 shrink-0">
                  <Package size={13} />
                </div>
              )}
              <div className="min-w-0">
                <span className="block text-[11px] font-medium text-zinc-200 truncate">
                  {listing.title}
                </span>
                <span className="block text-[10px] font-mono-num text-emerald-400">
                  ₹{listing.price}
                </span>
              </div>
            </Link>
          )}
        </div>

        {/* Messages Feed */}
        <div className="flex-1 bg-zinc-950/70 border-x border-zinc-800 p-4 overflow-y-auto space-y-3 min-h-[55vh] max-h-[65vh]">
          {loading ? (
            <div className="h-full flex flex-col items-center justify-center gap-2 text-zinc-500 py-16">
              <Loader2 size={20} className="animate-spin text-emerald-500" />
              <span className="text-xs font-mono uppercase tracking-wider">
                Loading messages...
              </span>
            </div>
          ) : messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-500 flex items-center justify-center">
                <MessageSquare size={18} />
              </div>
              <p className="text-xs font-medium text-zinc-300">
                Start the conversation
              </p>
              <p className="text-[11px] text-zinc-500 max-w-xs">
                Ask about item condition or suggest a daytime meetup at Campus 3 Library or Food Court.
              </p>
            </div>
          ) : (
            messages.map((msg) => {
              const isMine = msg.sender_id === user.id;
              return (
                <div
                  key={msg.id}
                  className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[78%] rounded-xl px-3.5 py-2 text-sm leading-relaxed ${
                      isMine
                        ? 'bg-emerald-600 text-white rounded-br-sm'
                        : 'bg-zinc-900 border border-zinc-800 text-zinc-100 rounded-bl-sm'
                    }`}
                  >
                    <p className="whitespace-pre-wrap break-words">
                      {msg.content}
                    </p>
                    {msg.created_at && (
                      <span
                        className={`block text-[10px] font-mono mt-1 text-right ${
                          isMine ? 'text-emerald-100/80' : 'text-zinc-500'
                        }`}
                      >
                        {new Date(msg.created_at).toLocaleTimeString('en-IN', {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    )}
                  </div>
                </div>
              );
            })
          )}
          <div ref={bottomRef} />
        </div>

        {/* Message Composer */}
        <form
          onSubmit={handleSend}
          className="bg-zinc-900 border border-zinc-800 rounded-b-xl p-3 flex items-center gap-2"
        >
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Write a message or propose a meetup spot..."
            className="flex-1 px-3.5 py-2 text-sm bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-emerald-600 transition-colors"
          />
          <button
            type="submit"
            disabled={sending || !newMessage.trim()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            {sending ? (
              <Loader2 size={15} className="animate-spin" />
            ) : (
              <>
                <span>Send</span>
                <Send size={14} />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}