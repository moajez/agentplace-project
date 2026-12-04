import React, { useState } from 'react';
import { PACKAGES } from '../../data/knowledgeBase';
import { Sparkles, Check, Plus, Calendar, DollarSign, Clock, ArrowRight } from 'lucide-react';

interface AddonItem {
  id: string;
  name: string;
  desc: string;
  price: number;
}

const AVAILABLE_ADDONS: AddonItem[] = [
  {
    id: 'late_night',
    name: 'Extended Celebration (+1 Hour)',
    desc: 'Extend conservatory dancing and bar service until 1:00 AM with setup staff.',
    price: 1200,
  },
  {
    id: 'lawn_ceremony',
    name: 'South Meadow Ceremony Arch & Chairs',
    desc: 'Handcrafted birch arch, fruitwood chairs for up to 225 guests, and sound PA.',
    price: 950,
  },
  {
    id: 'bridal_brunch',
    name: 'Bridal Suite Champagne Brunch',
    desc: 'Local Hudson Valley artisanal pastries, seasonal fruit, charcuterie & mimosa bar.',
    price: 650,
  },
  {
    id: 'string_trio',
    name: 'Garden Ceremony String Trio',
    desc: 'Classical and contemporary acoustic arrangements for pre-ceremony & vows.',
    price: 1100,
  },
  {
    id: 'copper_firepit',
    name: 'Copper Firepit Lounge & S’mores',
    desc: 'Terrace fire bowls attended by staff with artisan chocolate & graham bar.',
    price: 450,
  },
];

interface AddonCalculatorCardProps {
  initialPackageId?: string;
  guestCount?: number;
  onSelectBooking: () => void;
}

export const AddonCalculatorCard: React.FC<AddonCalculatorCardProps> = ({
  initialPackageId = 'glasshouse_evening',
  guestCount = 120,
  onSelectBooking,
}) => {
  const [selectedPackageId, setSelectedPackageId] = useState<string>(initialPackageId);
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['lawn_ceremony']);

  const currentPkg = PACKAGES.find((p) => p.id === selectedPackageId) || PACKAGES[0];
  const addonsTotal = selectedAddons.reduce((sum, id) => {
    const item = AVAILABLE_ADDONS.find((a) => a.id === id);
    return sum + (item ? item.price : 0);
  }, 0);

  const grandTotal = currentPkg.startingPrice + addonsTotal;
  const deposit25 = Math.round(grandTotal * 0.25);
  const milestone50 = Math.round(grandTotal * 0.50);
  const final25 = Math.round(grandTotal * 0.25);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="bg-white rounded-2xl p-5 border border-hairline shadow-sm my-3 text-left">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-hairline">
        <div>
          <span className="text-[10px] uppercase tracking-wider text-antiqueGold font-medium">
            Estate Enhancement Engine
          </span>
          <h3 className="font-serif text-2xl font-bold text-forest-800">
            Curated Add-Ons & Payment Schedule
          </h3>
        </div>
        <div className="text-right">
          <span className="text-[11px] text-mutedGray block">Total with Enhancements</span>
          <span className="font-serif text-2xl font-bold text-forest-900">
            ${grandTotal.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Package Selector Pills */}
      <div className="mt-3.5 mb-2">
        <label className="text-[11px] font-semibold text-forest-800 block mb-1.5">
          Select Base Collection:
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
          {PACKAGES.map((pkg) => (
            <button
              key={pkg.id}
              onClick={() => setSelectedPackageId(pkg.id)}
              className={`p-2 rounded-xl border text-left transition ${
                selectedPackageId === pkg.id
                  ? 'bg-forest-900 text-white border-forest-900 shadow-2xs'
                  : 'bg-white hover:bg-cream-50 text-forest-800 border-hairline'
              }`}
            >
              <div className="text-[11px] font-semibold truncate">{pkg.name}</div>
              <div className={`text-[10px] ${selectedPackageId === pkg.id ? 'text-amber-200' : 'text-antiqueGold'}`}>
                From ${pkg.startingPrice.toLocaleString()}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Add-ons List */}
      <div className="mt-3 space-y-2">
        <label className="text-[11px] font-semibold text-forest-800 block">
          Select Celebration Enhancements:
        </label>
        {AVAILABLE_ADDONS.map((addon) => {
          const isChecked = selectedAddons.includes(addon.id);
          return (
            <div
              key={addon.id}
              onClick={() => toggleAddon(addon.id)}
              className={`p-2.5 rounded-xl border transition flex items-center justify-between cursor-pointer ${
                isChecked
                  ? 'bg-[#F2F6F3] border-[#1C3024]/40 shadow-2xs'
                  : 'bg-white hover:bg-cream-50 border-hairline'
              }`}
            >
              <div className="flex items-start gap-2.5 min-w-0 pr-2">
                <div
                  className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center shrink-0 border transition ${
                    isChecked
                      ? 'bg-[#1C3024] border-[#1C3024] text-white'
                      : 'border-[#CCC4B4] bg-white'
                  }`}
                >
                  {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                </div>
                <div>
                  <span className="text-xs font-semibold text-forest-900 block">
                    {addon.name}
                  </span>
                  <span className="text-[11px] text-mutedGray block line-clamp-1">
                    {addon.desc}
                  </span>
                </div>
              </div>
              <span className="text-xs font-bold text-forest-900 shrink-0">
                +${addon.price.toLocaleString()}
              </span>
            </div>
          );
        })}
      </div>

      {/* Payment Schedule Breakdown */}
      <div className="mt-4 p-3 bg-cream-50 rounded-xl border border-hairline/60">
        <span className="text-[11px] uppercase tracking-wider text-antiqueGold font-semibold block mb-2">
          Transparent Payment Milestones
        </span>
        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div className="bg-white p-2 rounded-lg border border-hairline/80">
            <span className="text-[10px] text-mutedGray block">25% Date Hold</span>
            <span className="font-bold text-forest-900">${deposit25.toLocaleString()}</span>
          </div>
          <div className="bg-white p-2 rounded-lg border border-hairline/80">
            <span className="text-[10px] text-mutedGray block">50% at 120 Days</span>
            <span className="font-bold text-forest-900">${milestone50.toLocaleString()}</span>
          </div>
          <div className="bg-white p-2 rounded-lg border border-hairline/80">
            <span className="text-[10px] text-mutedGray block">Final 25% at 30 Days</span>
            <span className="font-bold text-forest-900">${final25.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* CTA Button */}
      <div className="mt-4 flex items-center justify-between pt-2">
        <span className="text-[11px] text-mutedGray">
          {selectedAddons.length} enhancements selected (${addonsTotal.toLocaleString()})
        </span>
        <button
          onClick={onSelectBooking}
          className="h-[38px] px-4 rounded-full bg-[#1C3024] hover:bg-[#14241B] text-white text-xs font-medium flex items-center gap-1.5 transition shadow-2xs cursor-pointer"
        >
          <span>Schedule Walkthrough Tour</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
