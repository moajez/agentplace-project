import React, { useState } from 'react';
import { calculateEstimate, DayEstimate, VenuePackage } from '../../data/knowledgeBase';
import { Calendar, Clock, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

interface EstimateCardProps {
  packageData: VenuePackage;
  initialEstimate: DayEstimate;
  initialGuests: number;
  onProceedToCalendar: (mode: 'wedding_date' | 'tour', guests: number) => void;
  onRequestProposal: (estimate: DayEstimate) => void;
}

export const EstimateCard: React.FC<EstimateCardProps> = ({
  packageData,
  initialEstimate,
  initialGuests,
  onProceedToCalendar,
  onRequestProposal,
}) => {
  const [guests, setGuests] = useState<number>(initialGuests);
  const [dayTypeIndex, setDayTypeIndex] = useState<number>(6); // 6 = Saturday, 5 = Friday, 2 = Weekday
  const [monthIndex, setMonthIndex] = useState<number>(8); // September

  // Recalculate dynamically
  const currentEstimate = calculateEstimate({
    packageId: packageData.id,
    guestCount: guests,
    month: monthIndex,
    dayOfWeek: dayTypeIndex,
  });

  return (
    <div className="bg-white rounded-2xl p-5 border border-hairline shadow-sm my-3 text-left">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-hairline">
        <div>
          <span className="text-[11px] uppercase tracking-wider text-antiqueGold font-medium">
            2027 Transparent Estimate Breakdown
          </span>
          <h3 className="font-serif text-2xl font-bold text-forest-800">
            {packageData.name}
          </h3>
        </div>
        <div className="text-right">
          <span className="text-[11px] text-mutedGray uppercase tracking-wider">Estimated Venue Fee</span>
          <div className="font-serif text-2xl font-bold text-forest-800">
            ${currentEstimate.estimatedTotalVenue.toLocaleString()}
          </div>
        </div>
      </div>

      {/* Interactive Guest Count Slider */}
      <div className="mt-4 p-3.5 bg-cream-50 rounded-xl border border-hairline/60">
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-semibold text-forest-800 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-antiqueGold" />
            <span>Guest Count:</span>
            <span className="text-sm font-bold text-forest-900 bg-white px-2 py-0.5 rounded border border-hairline">
              {guests} guests
            </span>
          </label>
          <span className="text-[11px] text-mutedGray">Max capacity: 225</span>
        </div>
        <input
          type="range"
          min="20"
          max="225"
          step="5"
          value={guests}
          onChange={(e) => setGuests(parseInt(e.target.value, 10))}
          className="w-full accent-forest-700 cursor-pointer h-1.5 bg-cream-200 rounded-lg"
        />
        <div className="flex justify-between text-[10px] text-mutedGray mt-1">
          <span>20 (Intimate)</span>
          <span>120 (Classic)</span>
          <span>225 (Full Estate)</span>
        </div>
      </div>

      {/* Day & Season Filters */}
      <div className="grid grid-cols-2 gap-2 mt-3">
        <div>
          <label className="text-[11px] text-mutedGray font-medium block mb-1">Celebration Day:</label>
          <div className="grid grid-cols-3 gap-1">
            {[
              { label: 'Sat', day: 6 },
              { label: 'Fri/Sun', day: 5 },
              { label: 'Mon–Thu', day: 2 },
            ].map((item) => (
              <button
                key={item.label}
                onClick={() => setDayTypeIndex(item.day)}
                className={`py-1 text-xs rounded-md border text-center transition-all ${
                  dayTypeIndex === item.day
                    ? 'bg-forest-700 text-white border-forest-700 font-medium'
                    : 'bg-white text-forest-700 border-hairline hover:bg-cream-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-[11px] text-mutedGray font-medium block mb-1">Season:</label>
          <select
            value={monthIndex}
            onChange={(e) => setMonthIndex(parseInt(e.target.value, 10))}
            className="w-full py-1.5 px-2 bg-white text-xs border border-hairline rounded-md text-forest-800 focus:outline-none focus:ring-1 focus:ring-forest-700"
          >
            <option value={8}>Fall (Sep–Oct) · Prime Foliage</option>
            <option value={4}>Spring (May–Jun) · Garden Bloom</option>
            <option value={6}>Summer (Jul–Aug) · Golden Evenings</option>
            <option value={0}>Winter (Nov–Mar) · Cozy Conservatory</option>
          </select>
        </div>
      </div>

      {/* Itemized Calculation */}
      <div className="mt-4 pt-3 border-t border-hairline space-y-2 text-xs">
        <div className="flex justify-between text-mutedGray">
          <span>Base Package ({packageData.name}):</span>
          <span className="font-mono text-forest-800">${packageData.startingPrice.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-mutedGray">
          <span>Season & Day Adjustment ({currentEstimate.seasonName.split(' ')[0]} · {currentEstimate.dayType}):</span>
          <span className="font-mono text-forest-800">
            {currentEstimate.seasonAdjustment + currentEstimate.dayAdjustment >= 0 ? '+' : ''}
            ${(currentEstimate.seasonAdjustment + currentEstimate.dayAdjustment).toLocaleString()}
          </span>
        </div>
        <div className="flex justify-between text-mutedGray">
          <span>Estimated F&B Catering Coordination (${95}–${145}/guest × {guests}):</span>
          <span className="font-mono text-forest-800">
            ${currentEstimate.estimatedFAndBRange[0].toLocaleString()} – ${currentEstimate.estimatedFAndBRange[1].toLocaleString()}
          </span>
        </div>

        <div className="p-2.5 bg-forest-50 rounded-lg flex items-center justify-between text-forest-900 font-medium mt-2">
          <div>
            <span className="text-xs uppercase tracking-wider block text-forest-700 font-semibold">
              Total Estimated Investment
            </span>
            <span className="text-[11px] text-mutedGray">Includes venue rental + estimated catering</span>
          </div>
          <div className="text-right">
            <div className="font-serif text-lg font-bold text-forest-900">
              ${currentEstimate.estimatedTotalRange[0].toLocaleString()} – ${currentEstimate.estimatedTotalRange[1].toLocaleString()}
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <p className="mt-3 text-[11px] text-mutedGray/80 italic text-center">
        * Estimate, not a final quote. Final pricing is confirmed in a written proposal following menu selection and date hold.
      </p>

      {/* Call to Actions */}
      <div className="mt-4 pt-3 border-t border-hairline flex flex-col sm:flex-row gap-2">
        <button
          onClick={() => onProceedToCalendar('tour', guests)}
          className="flex-1 py-2.5 px-4 rounded-full bg-forest-700 hover:bg-forest-800 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-sm"
        >
          <Clock className="w-3.5 h-3.5 text-antiqueGold" />
          <span>Book an Estate Tour</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={() => onProceedToCalendar('wedding_date', guests)}
          className="flex-1 py-2.5 px-4 rounded-full bg-cream-100 hover:bg-white text-forest-800 border border-hairline text-xs font-medium flex items-center justify-center gap-1.5 transition-all"
        >
          <Calendar className="w-3.5 h-3.5 text-forest-700" />
          <span>Check 2027 Dates</span>
        </button>
      </div>
    </div>
  );
};
