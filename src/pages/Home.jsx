import { useEffect, useMemo, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import HeroBanner from '../components/HeroBanner';
import ListingCard from '../components/ListingCard';
import DemandCard from '../components/DemandCard';
import FooterAbout from '../components/FooterAbout';
import {
  Search,
  SlidersHorizontal,
  X,
  Loader2,
  PackageOpen,
  Sparkles,
  MapPin
} from 'lucide-react';
import { toast } from 'sonner';

const CATEGORIES = [
  'All',
  'Bicycles & Mobility',
  'Textbooks & Notes',
  'Electronics & Calculators',
  'Lab Coats, Drafters & Kits',
  'Hostel & Room Essentials',
  'Clearance'
];

const CAMPUS_SPOTS = [
  'All KIIT Spots',
  'Campus 3 (Library & KSOM)',
  'KP Boys Hostels (KP-6 / 7 / 9)',
  'QC Girls Hostels (QC-2 / 4 / 8)',
  'Campus 6 (Sports Complex & Gym)',
  'Campus 12 (Food Court & Central)'
];

const SEMESTER_KITS = [
  { label: 'All Kits', value: 'All' },
  { label: '1st Year Core', value: '1st Year' },
  { label: 'CSE / IT Bundle', value: 'CSE / IT' },
  { label: 'ECE / EE Lab Kit', value: 'ECE / EE' },
  { label: 'Mech / Civil Drafter', value: 'Mechanical / Civil' },
  { label: 'Final Year / Placements', value: 'Final Year' }
];

export default function Home({ onOpenSell, onOpenDemand, onOpenAuth }) {
  const { user } = useAuth();

  const [listings, setListings] = useState([]);
  const [demands, setDemands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('listings');

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSpot, setSelectedSpot] = useState('All KIIT Spots');
  const [selectedKit, setSelectedKit] = useState('All');
  const [onlyFresh, setOnlyFresh] = useState(false);
  const [fourteenDaysAgo] = useState(
    () => Date.now() - 14 * 24 * 60 * 60 * 1000
  );

  useEffect(() => {
    const fetchMarketplaceData = async () => {
      try {
        setLoading(true);

        const { data: listingsData, error: listingsError } = await supabase
          .from('listings')
          .select('*')
          .order('created_at', { ascending: false });

        if (listingsError) throw listingsError;
        setListings(listingsData || []);

        const { data: demandsData, error: demandsError } = await supabase
          .from('demands')
          .select('*')
          .order('created_at', { ascending: false });

        if (!demandsError && demandsData) {
          setDemands(demandsData);
        }
      } catch (err) {
        console.error('Error fetching marketplace data:', err);
        toast.error('Could not load campus listings');
      } finally {
        setLoading(false);
      }
    };

    fetchMarketplaceData();
  }, []);

  const handleSellClick = () => {
    if (!user && onOpenAuth) {
      toast.info('Sign in to list an item on CampusMarket');
      onOpenAuth();
      return;
    }
    onOpenSell?.();
  };

  const handleDemandClick = () => {
    if (!user && onOpenAuth) {
      toast.info('Sign in to post a gear request');
      onOpenAuth();
      return;
    }
    onOpenDemand?.();
  };

  const filteredListings = useMemo(() => {
    return listings.filter((item) => {
      if (onlyFresh && item.created_at) {
        const createdTime = new Date(item.created_at).getTime();
        if (!Number.isNaN(createdTime) && createdTime < fourteenDaysAgo) {
          return false;
        }
      }

      if (selectedCategory !== 'All') {
        if (selectedCategory === 'Clearance') {
          if (!item.is_clearance && item.category !== 'Clearance') return false;
        } else if (item.category !== selectedCategory) {
          return false;
        }
      }

      if (selectedSpot !== 'All KIIT Spots') {
        const spotPrefix = selectedSpot.split(' (')[0].toLowerCase();
        const itemLoc = (item.location || '').toLowerCase();
        if (!itemLoc.includes(spotPrefix)) return false;
      }

      if (selectedKit !== 'All') {
        const sem = (item.target_semester || '').toLowerCase();
        const cat = (item.category || '').toLowerCase();
        const title = (item.title || '').toLowerCase();
        const kitKey = selectedKit.toLowerCase();
        if (
          !sem.includes(kitKey) &&
          !cat.includes(kitKey) &&
          !title.includes(kitKey)
        ) {
          return false;
        }
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const haystack = [
          item.title,
          item.description,
          item.category,
          item.location,
          item.seller_name
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();

        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }, [
    listings,
    onlyFresh,
    fourteenDaysAgo,
    selectedCategory,
    selectedSpot,
    selectedKit,
    searchQuery
  ]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'All' ||
    selectedSpot !== 'All KIIT Spots' ||
    selectedKit !== 'All';

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedSpot('All KIIT Spots');
    setSelectedKit('All');
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 flex flex-col">
      {/* Hero Section */}
      <HeroBanner
        onOpenSell={handleSellClick}
        onOpenDemand={handleDemandClick}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          setActiveTab('listings');
        }}
      />

      {/* Main Marketplace Feed */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 space-y-6 flex-1">
        {/* Search, Mode Switch & Filter Bar */}
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-4 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search cycles, calculators, drafters, PYQ notes..."
                className="w-full pl-10 pr-9 py-2 text-sm bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-emerald-600 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-zinc-500 hover:text-zinc-200 cursor-pointer"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Feed Switcher & Freshness Toggle */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-lg bg-zinc-950 p-1 border border-zinc-800">
                <button
                  type="button"
                  onClick={() => setActiveTab('listings')}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    activeTab === 'listings'
                      ? 'bg-zinc-800 text-white'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  Listings ({filteredListings.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('demands')}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    activeTab === 'demands'
                      ? 'bg-zinc-800 text-white'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  Gear Requests ({demands.length})
                </button>
              </div>

              <button
                type="button"
                onClick={() => setOnlyFresh((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                  onlyFresh
                    ? 'bg-emerald-950/60 border-emerald-700/70 text-emerald-400'
                    : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <Sparkles size={13} />
                <span>14d Fresh Only</span>
              </button>
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                    active
                      ? 'bg-zinc-100 text-zinc-950 border-zinc-100'
                      : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:text-zinc-200 hover:border-zinc-700'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Semester Kits & Campus Spot Selector */}
          <div className="pt-3 border-t border-zinc-800/80 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
              <span className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider text-zinc-500 mr-1 shrink-0">
                <SlidersHorizontal size={12} /> Kits:
              </span>
              {SEMESTER_KITS.map((kit) => {
                const active = selectedKit === kit.value;
                return (
                  <button
                    key={kit.value}
                    type="button"
                    onClick={() => setSelectedKit(kit.value)}
                    className={`shrink-0 px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-emerald-600 text-white'
                        : 'bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {kit.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <div className="relative flex-1 sm:w-64">
                <MapPin
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none"
                />
                <select
                  value={selectedSpot}
                  onChange={(e) => setSelectedSpot(e.target.value)}
                  aria-label="Filter by campus location"
                  className="w-full pl-8 pr-3 py-1.5 text-xs font-medium bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-200 focus:outline-none focus:border-emerald-600"
                >
                  {CAMPUS_SPOTS.map((spot) => (
                    <option key={spot} value={spot}>
                      {spot}
                    </option>
                  ))}
                </select>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="px-2.5 py-1.5 text-xs font-medium text-zinc-400 hover:text-zinc-100 underline underline-offset-4 cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Feed Content */}
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center gap-3 text-zinc-500">
            <Loader2 size={24} className="animate-spin text-emerald-500" />
            <span className="text-xs font-mono uppercase tracking-wider">
              Loading campus inventory...
            </span>
          </div>
        ) : activeTab === 'listings' ? (
          filteredListings.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredListings.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          ) : (
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl py-16 px-6 text-center space-y-3">
              <div className="w-11 h-11 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-500 flex items-center justify-center mx-auto">
                <PackageOpen size={20} />
              </div>
              <h3 className="text-sm font-semibold text-zinc-100">
                No matching listings found
              </h3>
              <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                Try clearing your active filters or post a gear request so hostel peers can reach out.
              </p>
              <div className="pt-2 flex items-center justify-center gap-2.5">
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="px-3.5 py-2 rounded-lg border border-zinc-700 text-xs font-semibold text-zinc-200 hover:bg-zinc-800 cursor-pointer"
                  >
                    Clear Filters
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleDemandClick}
                  className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white cursor-pointer"
                >
                  Request Gear
                </button>
              </div>
            </div>
          )
        ) : demands.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {demands.map((demand) => (
              <DemandCard key={demand.id} demand={demand} />
            ))}
          </div>
        ) : (
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl py-16 px-6 text-center space-y-3">
            <h3 className="text-sm font-semibold text-zinc-100">
              No active gear requests yet
            </h3>
            <p className="text-xs text-zinc-400 max-w-sm mx-auto">
              Looking for a bicycle, scientific calculator, or drafter before mid-sems? Post what you need.
            </p>
            <button
              type="button"
              onClick={handleDemandClick}
              className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white cursor-pointer"
            >
              Post a Request
            </button>
          </div>
        )}
      </div>

      {/* Footer */}
      <FooterAbout />
    </div>
  );
}