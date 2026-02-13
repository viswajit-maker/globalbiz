
import React from 'react';
import { CheckCircle, ShieldCheck, Leaf, Star, Globe, TrendingUp, ShieldAlert, Award } from 'lucide-react';

export const COLORS = {
  primary: '#0f172a',
  secondary: '#0ea5e9',
  accent: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444'
};

export const VerifiedBadge = ({ size = 16, className = "" }) => (
  <div className={`inline-flex items-center gap-1 text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full border border-emerald-100 ${className}`}>
    <ShieldCheck size={size} />
    <span className="text-[10px] font-bold uppercase tracking-wider">Verified</span>
  </div>
);

export const GreenBadge = ({ size = 16, className = "" }) => (
  <div className={`inline-flex items-center gap-1 text-green-600 bg-green-50 px-1.5 py-0.5 rounded-full border border-green-100 ${className}`}>
    <Leaf size={size} />
    <span className="text-[10px] font-bold uppercase tracking-wider">Eco Trade</span>
  </div>
);

export const PremiumBadge = ({ size = 16, className = "" }) => (
  <div className={`inline-flex items-center gap-1 text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded-full border border-amber-100 ${className}`}>
    <Award size={size} />
    <span className="text-[10px] font-bold uppercase tracking-wider">Premium</span>
  </div>
);
