
import React, { useState } from 'react';
import { Search, Package, MapPin, Globe, Star, ExternalLink, ShieldAlert } from 'lucide-react';
import { Listing, UserStatus, BusinessUser } from '../types';
import { VerifiedBadge, GreenBadge } from '../constants';

interface MarketplaceProps {
  listings: Listing[];
  currentUser: BusinessUser;
  onInquire?: (listing: Listing) => void;
}

const Marketplace: React.FC<MarketplaceProps> = ({ listings, currentUser, onInquire }) => {
  const [filter, setFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = listings.filter(l => {
    const matchesType = filter === 'ALL' || l.type === filter;
    const matchesSearch = l.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          l.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search products or business needs..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          {['ALL', 'PRODUCT', 'NEED'].map(t => (
            <button 
              key={t}
              onClick={() => setFilter(t)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${filter === t ? 'bg-sky-600 text-white shadow-md shadow-sky-100' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
            >
              {t === 'ALL' ? 'All' : t === 'PRODUCT' ? 'Products' : 'Buying Needs'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(listing => (
          <div key={listing.id} className="group bg-white rounded-3xl border border-slate-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="relative aspect-square bg-slate-100 overflow-hidden">
              <img src={listing.images[0]} alt={listing.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                <VerifiedBadge />
                {listing.sustainabilityScore > 80 && <GreenBadge />}
              </div>
              <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-md shadow-lg px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest text-slate-900 border border-white/20">
                {listing.type}
              </div>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-2 gap-4">
                <h3 className="font-bold text-slate-900 group-hover:text-sky-600 transition-colors line-clamp-1 flex-1">{listing.title}</h3>
                <span className="text-sky-600 font-black text-sm whitespace-nowrap">{listing.priceRange}</span>
              </div>
              <p className="text-slate-500 text-sm line-clamp-2 mb-6 h-10 leading-relaxed">{listing.description}</p>
              
              <div className="grid grid-cols-2 gap-y-3 mb-6 border-t border-slate-50 pt-6">
                <div className="flex items-center gap-2.5 text-xs font-medium text-slate-600">
                  <Package size={14} className="text-slate-400" />
                  <span>MOQ: {listing.moq}</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-medium text-slate-600">
                  <MapPin size={14} className="text-slate-400" />
                  <span>{listing.location}</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-medium text-slate-600">
                  <Globe size={14} className="text-slate-400" />
                  <span>{listing.exportAvailability ? 'Export Ready' : 'Domestic'}</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-medium text-slate-600">
                  <Star size={14} className="text-amber-400 fill-amber-400" />
                  <span>Top Rated</span>
                </div>
              </div>

              {currentUser.status === UserStatus.VERIFIED ? (
                <button 
                  onClick={() => onInquire?.(listing)}
                  className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 hover:shadow-lg transition-all"
                >
                  Inquire Now <ExternalLink size={16} />
                </button>
              ) : (
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center gap-3 text-slate-400 italic text-xs">
                  <ShieldAlert size={16} className="shrink-0" />
                  <span>Complete verification to connect with this supplier</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      
      {filtered.length === 0 && (
        <div className="p-20 text-center bg-white rounded-3xl border border-slate-100">
          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="text-slate-300" />
          </div>
          <p className="text-slate-500 font-medium">No matches found for your search.</p>
        </div>
      )}
    </div>
  );
};

export default Marketplace;
