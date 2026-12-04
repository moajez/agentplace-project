import React, { useState } from 'react';
import { getAvailabilityForMonth, DayAvailability, TourSlot } from '../../data/knowledgeBase';
import { ChevronLeft, ChevronRight, Sun, Sunset, AlertCircle, Clock, Check, ArrowRight } from 'lucide-react';

interface CalendarCardProps {
  mode: 'tour' | 'wedding_date';
  initialYear?: number;
  initialMonth?: number;
  onSelectSlot: (date: string, time: string) => void;
  onSelectWeddingDate: (date: string, season: string) => void;
}

export const CalendarCard: React.FC<CalendarCardProps> = ({
  mode,
  initialYear = 2027,
  initialMonth = 8, // September
  onSelectSlot,
  onSelectWeddingDate,
}) => {
  const [year, setYear] = useState<number>(initialYear);
  const [month, setMonth] = useState<number>(initialMonth);
  const [selectedDateStr, setSelectedDateStr] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [bookedWarning, setBookedWarning] = useState<string | null>(null);
  const [alternativeDates, setAlternativeDates] = useState<string[]>([]);

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];

  const daysAvailability = getAvailabilityForMonth(year, month);
  const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0 = Sun

  const handlePrevMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
    setSelectedDateStr(null);
    setSelectedSlot(null);
    setBookedWarning(null);
  };

  const handleNextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
    setSelectedDateStr(null);
    setSelectedSlot(null);
    setBookedWarning(null);
  };

  const selectedDayData = daysAvailability.find((d) => d.date === selectedDateStr);

  const handleDateClick = (dayData: DayAvailability) => {
    if (dayData.status === 'booked') {
      setBookedWarning(`${formatDateHuman(dayData.date)} is already reserved.`);
      // Find 2 nearest open Saturdays/Fridays
      const alternatives = daysAvailability
        .filter((d) => (d.dayOfWeek === 6 || d.dayOfWeek === 5) && d.status === 'open' && d.date !== dayData.date)
        .slice(0, 2)
        .map((d) => d.date);
      setAlternativeDates(alternatives);
      setSelectedDateStr(null);
      return;
    }

    setBookedWarning(null);
    setAlternativeDates([]);
    setSelectedDateStr(dayData.date);
    setSelectedSlot(null);

    if (mode === 'wedding_date') {
      onSelectWeddingDate(dayData.date, dayData.season);
    }
  };

  const formatDateHuman = (dStr: string) => {
    const parts = dStr.split('-');
    const dateObj = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
    return dateObj.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
  };

  // Weather insight lookup
  const getDateInsights = (monthNum: number) => {
    switch (monthNum) {
      case 4:
      case 5:
        return {
          weather: 'Avg 72°F · Clear skies · Dogwood & lilac blooms',
          sunset: 'Sunset 8:15 PM · Golden hour 7:20 PM – 8:10 PM',
          note: 'Peak spring season — stunning garden photography',
        };
      case 6:
      case 7:
        return {
          weather: 'Avg 81°F · Warm summer evening breeze',
          sunset: 'Sunset 8:28 PM · Long twilight for outdoor dancing',
          note: 'Lush green lawns and blooming hydrangeas',
        };
      case 8:
      case 9:
        return {
          weather: 'Avg 68°F · Crisp autumn air · Low rain (10%)',
          sunset: 'Sunset 7:15 PM · Dramatic golden hour foliage lighting',
          note: 'Coveted peak fall season — Hudson Valley colors',
        };
      default:
        return {
          weather: 'Avg 48°F · Cozy indoor heating throughout conservatory',
          sunset: 'Sunset 5:10 PM · Candlelit ambiance with glass roof stars',
          note: 'Winter botanical wonderland',
        };
    }
  };

  const insights = getDateInsights(month);

  return (
    <div className="bg-white rounded-2xl p-5 border border-hairline shadow-sm my-3 text-left">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-hairline">
        <div>
          <span className="text-[11px] uppercase tracking-wider text-antiqueGold font-medium">
            {mode === 'tour' ? 'Schedule a Private Tour' : '2027 Wedding Date Calendar'}
          </span>
          <h3 className="font-serif text-2xl font-bold text-forest-800">
            {monthNames[month]} {year}
          </h3>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={handlePrevMonth}
            className="p-1.5 rounded-full hover:bg-cream-100 text-forest-700 transition"
            title="Previous month"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={handleNextMonth}
            className="p-1.5 rounded-full hover:bg-cream-100 text-forest-700 transition"
            title="Next month"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 py-2 text-[11px] text-mutedGray border-b border-hairline/60">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          <span>Open Date</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
          <span>Limited Slots</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
          <span>Booked / Closed</span>
        </div>
      </div>

      {/* Booked warning and nearest alternatives */}
      {bookedWarning && (
        <div className="mt-3 p-3 bg-amber-50/80 border border-amber-200/80 rounded-xl text-xs text-amber-900 animate-fadeIn">
          <div className="flex items-center gap-2 font-medium">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>{bookedWarning}</span>
          </div>
          {alternativeDates.length > 0 && (
            <div className="mt-2 pt-2 border-t border-amber-200/60">
              <span className="text-[11px] text-amber-800 block mb-1.5">
                Suggested open alternatives nearby:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {alternativeDates.map((alt) => (
                  <button
                    key={alt}
                    onClick={() => {
                      const found = daysAvailability.find((d) => d.date === alt);
                      if (found) handleDateClick(found);
                    }}
                    className="px-2.5 py-1 bg-white hover:bg-amber-100 text-forest-800 border border-amber-300 rounded-md text-xs font-medium transition-all shadow-2xs"
                  >
                    {formatDateHuman(alt)} →
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Days Grid */}
      <div className="mt-3">
        {/* Days of week header */}
        <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-medium text-mutedGray mb-1">
          <span>Su</span>
          <span>Mo</span>
          <span>Tu</span>
          <span>We</span>
          <span>Th</span>
          <span>Fr</span>
          <span>Sa</span>
        </div>

        {/* Days cells */}
        <div className="grid grid-cols-7 gap-1">
          {/* Empty cells for leading days */}
          {[...Array(firstDayOfMonth)].map((_, idx) => (
            <div key={`empty-${idx}`} className="h-9" />
          ))}

          {daysAvailability.map((d) => {
            const dayNum = parseInt(d.date.split('-')[2], 10);
            const isSelected = selectedDateStr === d.date;
            const isBooked = d.status === 'booked';
            const isLimited = d.status === 'limited';

            let cellClass = 'bg-cream-50/80 text-forest-800 hover:bg-forest-100';
            if (isBooked) {
              cellClass = 'bg-gray-100/70 text-gray-400 line-through cursor-not-allowed';
            } else if (isSelected) {
              cellClass = 'bg-forest-700 text-white font-bold shadow-sm';
            } else if (isLimited) {
              cellClass = 'bg-amber-50 text-amber-900 border border-amber-200/50 hover:bg-amber-100';
            }

            return (
              <button
                key={d.date}
                onClick={() => handleDateClick(d)}
                disabled={isBooked}
                className={`h-9 rounded-lg flex flex-col items-center justify-center text-xs font-medium transition-all relative ${cellClass}`}
              >
                <span>{dayNum}</span>
                {!isBooked && !isSelected && (
                  <span
                    className={`w-1 h-1 rounded-full absolute bottom-1 ${
                      isLimited ? 'bg-amber-500' : 'bg-emerald-500'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Date insight banner (Section 11 wow feature) */}
      {selectedDateStr && (
        <div className="mt-4 p-3.5 bg-cream-50 rounded-xl border border-hairline/80 space-y-2 text-xs">
          <div className="font-semibold text-forest-900 flex items-center justify-between">
            <span>Selected Date: {formatDateHuman(selectedDateStr)}</span>
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-normal">
              Open for Celebration
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 border-t border-hairline/60 text-mutedGray">
            <div className="flex items-center gap-1.5">
              <Sun className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span className="text-[11px]">{insights.weather}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Sunset className="w-3.5 h-3.5 text-orange-500 shrink-0" />
              <span className="text-[11px]">{insights.sunset}</span>
            </div>
          </div>
          <p className="text-[11px] text-antiqueGold italic">
            ✦ {insights.note}
          </p>
        </div>
      )}

      {/* Tour Slots Selection (when mode is tour) */}
      {mode === 'tour' && selectedDateStr && selectedDayData && (
        <div className="mt-4 pt-3 border-t border-hairline">
          <label className="text-xs font-semibold text-forest-800 block mb-2">
            Select a Tour Time for {formatDateHuman(selectedDateStr)}:
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {selectedDayData.slots.map((slot) => {
              const isSlotSelected = selectedSlot === slot.time;
              return (
                <button
                  key={slot.id}
                  disabled={!slot.available}
                  onClick={() => setSelectedSlot(slot.time)}
                  className={`py-2 px-3 text-xs rounded-xl border font-medium flex items-center justify-center gap-1.5 transition-all ${
                    !slot.available
                      ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
                      : isSlotSelected
                      ? 'bg-forest-700 text-white border-forest-700 shadow-sm'
                      : 'bg-white text-forest-800 border-hairline hover:bg-cream-100'
                  }`}
                >
                  <Clock className="w-3 h-3" />
                  <span>{slot.time}</span>
                </button>
              );
            })}
          </div>

          {selectedSlot && (
            <button
              onClick={() => onSelectSlot(selectedDateStr, selectedSlot)}
              className="mt-4 w-full py-2.5 px-4 bg-forest-700 hover:bg-forest-800 text-white text-xs font-semibold rounded-full flex items-center justify-center gap-1.5 transition-all shadow-sm"
            >
              <span>Continue with {selectedSlot} Tour</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};
