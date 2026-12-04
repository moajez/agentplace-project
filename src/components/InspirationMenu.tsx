import React from 'react';
import { Calendar, DollarSign, CloudRain, Utensils, Compass, Sparkles, X, Heart } from 'lucide-react';

interface InspirationMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPrompt: (prompt: string, actionPayload?: any) => void;
}

export const InspirationMenu: React.FC<InspirationMenuProps> = ({
  isOpen,
  onClose,
  onSelectPrompt,
}) => {
  if (!isOpen) return null;

  const options = [
    {
      icon: DollarSign,
      title: 'Compare 2027 Packages & Estimates',
      desc: 'Transparent pricing for Glasshouse Evening, Grand Estate & Intimate tiers.',
      prompt: 'Compare 2027 packages and prices',
      actionPayload: { action: 'exploring_prices' },
    },
    {
      icon: Calendar,
      title: 'Check 2027 Saturday Availability',
      desc: 'Explore open weekends in prime spring and fall foliage seasons.',
      prompt: 'Check 2027 dates on the calendar',
      actionPayload: { id: 'check_dates' },
    },
    {
      icon: Compass,
      title: 'Schedule a Private Venue Tour',
      desc: 'Book a 45-minute walkthrough of the conservatory, lawn, and bridal suites.',
      prompt: 'Schedule an estate tour',
      actionPayload: { id: 'book_tour' },
    },
    {
      icon: CloudRain,
      title: 'Rain Plan & Conservatory Backup',
      desc: 'Learn about our 45-minute indoor weather transition guarantee.',
      prompt: 'What is your rain plan policy?',
    },
    {
      icon: Utensils,
      title: 'Catering & BYOB Bar Policies',
      desc: 'Curated farm-to-table culinary partners, outside caterer fees, and zero corkage.',
      prompt: 'Can we bring our own caterer and alcohol?',
    },
    {
      icon: Sparkles,
      title: '“Describe Your Dream Day” Vibe',
      desc: 'Tell us your vibe and let our agent find the exact package and season.',
      prompt: 'I want a romantic golden-hour ceremony in the garden with about 110 guests and candlelit conservatory dinner.',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-3 sm:p-4 bg-forest-900/50 backdrop-blur-xs animate-fadeIn">
      <div className="relative w-full max-w-md bg-[#FAF7F2] border border-hairline rounded-3xl p-5 shadow-2xl text-left animate-slideUp">
        <div className="flex items-center justify-between pb-3 border-b border-hairline">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-antiqueGold font-semibold">
              Concierge Menu
            </span>
            <h3 className="font-serif text-xl font-bold text-forest-900">
              Explore Hollis Hall
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-forest-700 hover:text-forest-900 rounded-full hover:bg-cream-200 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-3 space-y-2 max-h-[60vh] overflow-y-auto pr-1">
          {options.map((opt, i) => {
            const Icon = opt.icon;
            return (
              <button
                key={i}
                onClick={() => {
                  onSelectPrompt(opt.prompt, opt.actionPayload);
                  onClose();
                }}
                className="w-full p-2.5 rounded-xl bg-white hover:bg-cream-100 border border-hairline transition-all flex items-start gap-3 group text-left"
              >
                <div className="p-2 rounded-lg bg-cream-50 group-hover:bg-forest-100 text-forest-700 transition">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-xs font-semibold text-forest-900 block group-hover:text-forest-700">
                    {opt.title}
                  </span>
                  <span className="text-[11px] text-mutedGray line-clamp-1">
                    {opt.desc}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
