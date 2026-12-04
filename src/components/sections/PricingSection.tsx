import React, { useState } from 'react';
import { PACKAGES, calculateEstimate, VenuePackage } from '../../data/knowledgeBase';
import { Check, Users, Sparkles, Clock, ArrowRight, ShieldCheck, DollarSign } from 'lucide-react';

interface PricingSectionProps {
  onStartPlanning: (selectedPkg?: VenuePackage) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onStartPlanning }) => {
  const [selectedPackageId, setSelectedPackageId] = useState<string>('glasshouse_evening');
  const [guests, setGuests] = useState<number>(120);
  const [dayOfWeek, setDayOfWeek] = useState<number>(6); // Saturday
  const [seasonMonth, setSeasonMonth] = useState<number>(8); // September

  const activePackage = PACKAGES.find((p) => p.id === selectedPackageId) || PACKAGES[0];

  const currentEstimate = calculateEstimate({
    packageId: activePackage.id,
    guestCount: guests,
    month: seasonMonth,
    dayOfWeek: dayOfWeek,
  });

  return (
    <div className="w-full space-y-10 animate-fadeIn py-4">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="flex items-center justify-center gap-2 text-[#738075]">
          <div className="w-5 h-px bg-[#738075]" />
          <span className="text-[11px] uppercase tracking-[0.25em] font-medium">
            2027 TRANSPARENT INVESTMENT
          </span>
          <div className="w-5 h-px bg-[#738075]" />
        </div>
        <h2 className="font-serif text-4xl sm:text-5xl text-[#1B291E] font-normal tracking-tight">
          Clear, Upfront Celebration Pricing
        </h2>
        <p className="text-[16px] sm:text-[16.5px] text-[#556358] leading-relaxed">
          No surprise ceremony fees or service charges. Every Hollis Hall collection includes exclusive estate access, table & chair inventory, prep suites, and dedicated on-site venue coordination.
        </p>
      </div>

      {/* Package Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
        {PACKAGES.map((pkg) => {
          const isSelected = selectedPackageId === pkg.id;
          return (
            <div
              key={pkg.id}
              onClick={() => setSelectedPackageId(pkg.id)}
              className={`p-6 sm:p-7 rounded-3xl border transition-all duration-200 flex flex-col justify-between cursor-pointer ${
                isSelected
                  ? 'bg-white border-[#1C3024] shadow-md ring-2 ring-[#1C3024]/10'
                  : 'bg-white/80 border-[#DDD6C7] hover:border-[#1C3024]/40 hover:shadow-sm'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#EDE7DA] text-[#1C3024]">
                    <Users className="w-3.5 h-3.5" />
                    {pkg.guestRange}
                  </span>
                  <span className="text-xs uppercase tracking-wider text-[#8A7961] font-semibold">
                    2027 Tier
                  </span>
                </div>

                <h3 className="font-serif text-2xl sm:text-[26px] font-bold text-[#1B291E]">
                  {pkg.name}
                </h3>
                <p className="text-[13.5px] text-[#556358] mt-1 mb-4 leading-relaxed">
                  {pkg.tagline}
                </p>

                <div className="pb-4 mb-4 border-b border-[#EFEBE0]">
                  <span className="text-xs text-[#8A7961] uppercase tracking-wider block font-medium">
                    Starting Venue Investment
                  </span>
                  <div className="font-serif text-3xl sm:text-[34px] font-bold text-[#1B291E]">
                    ${pkg.startingPrice.toLocaleString()}
                    <span className="text-xs font-sans font-normal text-[#556358]"> / estate rental</span>
                  </div>
                </div>

                <ul className="space-y-2.5 mb-6">
                  {pkg.inclusions.map((inc, i) => (
                    <li key={i} className="flex items-start gap-2 text-[13px] sm:text-[13.5px] text-[#3D4B40] leading-relaxed">
                      <Check className="w-4 h-4 text-[#8A6F3B] shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedPackageId(pkg.id);
                  onStartPlanning(pkg);
                }}
                className={`w-full py-3 px-4 rounded-full text-[13px] font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                  isSelected
                    ? 'bg-[#1C3024] text-white shadow-xs'
                    : 'bg-[#FAF7F0] hover:bg-[#1C3024] hover:text-white text-[#1C3024] border border-[#DDD6C7]'
                }`}
              >
                <span>Select & Check Dates</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>

      {/* Live Estimate Calculator Card */}
      <div className="bg-white/90 border border-[#DDD6C7] rounded-3xl p-6 sm:p-8 text-left shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-6 border-b border-[#DDD6C7] gap-3">
          <div>
            <span className="text-xs uppercase tracking-wider text-[#8A7961] font-semibold block">
              Live Investment Estimator
            </span>
            <h3 className="font-serif text-3xl sm:text-[32px] font-bold text-[#1B291E]">
              Estimate for: {activePackage.name}
            </h3>
          </div>
          <div className="text-left sm:text-right">
            <span className="text-xs text-[#556358] uppercase tracking-wider block font-medium">Estimated Total Investment</span>
            <span className="font-serif text-3xl sm:text-[34px] font-bold text-[#1B291E]">
              ${currentEstimate.estimatedTotalRange[0].toLocaleString()} – ${currentEstimate.estimatedTotalRange[1].toLocaleString()}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls */}
          <div className="lg:col-span-6 space-y-5">
            {/* Guest Count Slider */}
            <div className="p-4 sm:p-5 bg-[#FAF7F0] rounded-2xl border border-[#DDD6C7]/70">
              <div className="flex items-center justify-between mb-2.5">
                <label className="text-[14px] font-semibold text-[#1B291E] flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#8A6F3B]" />
                  <span>Expected Guests:</span>
                  <span className="text-[14.5px] font-bold text-[#1C3024] bg-white px-2.5 py-0.5 rounded border border-[#DDD6C7]">
                    {guests} guests
                  </span>
                </label>
                <span className="text-xs text-[#556358]">Max capacity: 225</span>
              </div>
              <input
                type="range"
                min="20"
                max="225"
                step="5"
                value={guests}
                onChange={(e) => setGuests(parseInt(e.target.value, 10))}
                className="w-full accent-[#1C3024] cursor-pointer h-2 bg-[#E5DFCF] rounded-lg"
              />
              <div className="flex justify-between text-[11.5px] text-[#556358] mt-1.5 font-medium">
                <span>20 (Intimate)</span>
                <span>120 (Classic)</span>
                <span>225 (Full Estate)</span>
              </div>
            </div>

            {/* Day and Season Controls */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[13.5px] font-semibold text-[#1B291E] block mb-1.5">
                  Celebration Day:
                </label>
                <div className="grid grid-cols-3 gap-1">
                  {[
                    { label: 'Sat', day: 6 },
                    { label: 'Fri/Sun', day: 5 },
                    { label: 'Weekday', day: 2 },
                  ].map((item) => (
                    <button
                      key={item.label}
                      onClick={() => setDayOfWeek(item.day)}
                      className={`py-2 text-[12.5px] rounded-lg border font-medium transition cursor-pointer ${
                        dayOfWeek === item.day
                          ? 'bg-[#1C3024] text-white border-[#1C3024]'
                          : 'bg-white text-[#3D4B40] border-[#DDD6C7] hover:bg-[#FAF7F0]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[13.5px] font-semibold text-[#1B291E] block mb-1.5">
                  Target Season:
                </label>
                <select
                  value={seasonMonth}
                  onChange={(e) => setSeasonMonth(parseInt(e.target.value, 10))}
                  className="w-full py-2 px-3 bg-white text-[12.5px] border border-[#DDD6C7] rounded-lg text-[#1B291E] focus:outline-none focus:ring-1 focus:ring-[#1C3024] cursor-pointer"
                >
                  <option value={8}>Fall (Sep–Oct) · Prime Foliage</option>
                  <option value={4}>Spring (May–Jun) · Garden Bloom</option>
                  <option value={6}>Summer (Jul–Aug) · Golden Evenings</option>
                  <option value={0}>Winter (Nov–Mar) · Cozy Glasshouse</option>
                </select>
              </div>
            </div>
          </div>

          {/* Itemized Breakdown Table */}
          <div className="lg:col-span-6 bg-[#FAF7F0] p-5 sm:p-6 rounded-2xl border border-[#DDD6C7] space-y-3.5 text-[13.5px]">
            <span className="font-semibold text-xs text-[#1B291E] uppercase tracking-wider block border-b border-[#DDD6C7] pb-2">
              Itemized Breakdown
            </span>
            <div className="flex justify-between text-[#556358]">
              <span>Base Venue Fee ({activePackage.name}):</span>
              <span className="font-mono text-[#1B291E] font-medium">${activePackage.startingPrice.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-[#556358]">
              <span>Season & Day Multiplier ({currentEstimate.seasonName.split(' ')[0]} · {currentEstimate.dayType}):</span>
              <span className="font-mono text-[#1B291E] font-medium">
                {currentEstimate.seasonAdjustment + currentEstimate.dayAdjustment >= 0 ? '+' : ''}
                ${(currentEstimate.seasonAdjustment + currentEstimate.dayAdjustment).toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between text-[#556358]">
              <span>Adjusted Venue Rental:</span>
              <span className="font-mono font-semibold text-[#1B291E]">${currentEstimate.estimatedTotalVenue.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-[#556358] pt-2 border-t border-[#E5DFCF]">
              <span>Est. Food & Beverage Coordination (${95}–${145}/guest × {guests}):</span>
              <span className="font-mono text-[#1B291E] font-medium">
                ${currentEstimate.estimatedFAndBRange[0].toLocaleString()} – ${currentEstimate.estimatedFAndBRange[1].toLocaleString()}
              </span>
            </div>

            <div className="p-3.5 bg-white rounded-xl border border-[#DDD6C7] flex items-center justify-between font-semibold mt-3">
              <span className="text-[#1C3024] text-[13.5px]">Total Estimated Range:</span>
              <span className="font-serif text-xl sm:text-2xl text-[#1C3024]">
                ${currentEstimate.estimatedTotalRange[0].toLocaleString()} – ${currentEstimate.estimatedTotalRange[1].toLocaleString()}
              </span>
            </div>

            <div className="pt-2">
              <button
                onClick={() => onStartPlanning(activePackage)}
                className="w-full py-3 px-5 rounded-full bg-[#1C3024] hover:bg-[#14241B] text-white text-[13.5px] font-semibold flex items-center justify-center gap-2 transition shadow-sm cursor-pointer"
              >
                <span>Hold Date or Book Tour for {activePackage.name}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
