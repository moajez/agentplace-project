import React, { useState } from 'react';
import { BookingRecord } from '../../types/agent';
import { VENUE_INFO } from '../../data/knowledgeBase';
import { Sparkles, Copy, Check, X, Printer, Heart } from 'lucide-react';

interface DayGlanceCardProps {
  booking?: BookingRecord;
  onClose: () => void;
}

export const DayGlanceCard: React.FC<DayGlanceCardProps> = ({ booking, onClose }) => {
  const [copied, setCopied] = useState(false);

  const coupleName = booking?.coupleName || 'Clara & Liam';
  const partnerName = booking?.partnerName ? ` & ${booking.partnerName}` : '';
  const packageTitle = booking?.packageName || 'The Glasshouse Evening';
  const guests = booking?.guestCount || 120;
  const tourInfo = booking?.tourDate ? `${booking.tourDate} at ${booking.tourTime}` : 'Tour Scheduled';
  const bookingRef = booking?.reference || 'WM-4821';

  const handleCopy = () => {
    const text = `Hollis Hall Conservatory · Wedding Plan Summary\nCouple: ${coupleName}${partnerName}\nPackage: ${packageTitle}\nGuests: ${guests}\nTour: ${tourInfo} (Ref: ${bookingRef})\nVenue: ${VENUE_INFO.address}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-forest-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg bg-[#FAF7F2] border-2 border-[#D8C7A5] rounded-3xl p-6 sm:p-8 shadow-2xl text-center overflow-hidden">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-forest-700 hover:text-forest-900 rounded-full hover:bg-cream-200 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Vintage Botanical Filigree Border */}
        <div className="absolute top-2 left-2 w-8 h-8 border-t-2 border-l-2 border-[#8A6F3B]/50 rounded-tl-xl" />
        <div className="absolute top-2 right-2 w-8 h-8 border-t-2 border-r-2 border-[#8A6F3B]/50 rounded-tr-xl" />
        <div className="absolute bottom-2 left-2 w-8 h-8 border-b-2 border-l-2 border-[#8A6F3B]/50 rounded-bl-xl" />
        <div className="absolute bottom-2 right-2 w-8 h-8 border-b-2 border-r-2 border-[#8A6F3B]/50 rounded-br-xl" />

        {/* Top Monogram */}
        <div className="flex flex-col items-center mb-4">
          <div className="w-12 h-12 rounded-full border border-[#8A6F3B] flex items-center justify-center bg-white/80 shadow-xs mb-2">
            <Heart className="w-5 h-5 text-[#8A6F3B]" />
          </div>
          <span className="text-[11px] tracking-[0.25em] uppercase text-mutedGray font-medium">
            Hollis Hall Conservatory
          </span>
          <h2 className="font-serif text-3xl font-bold text-forest-900 mt-1">
            Your Day at a Glance
          </h2>
        </div>

        {/* Couple & Date */}
        <div className="my-4 py-3 border-y border-[#E5DFD5]">
          <div className="font-serif italic text-2xl text-forest-800">
            {coupleName}{partnerName}
          </div>
          <p className="text-xs text-mutedGray mt-1">
            A celebration of love in the Hudson Valley
          </p>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 gap-3 my-5 text-left text-xs">
          <div className="p-3 bg-white/80 rounded-xl border border-[#E5DFD5]">
            <span className="text-[10px] uppercase tracking-wider text-mutedGray block">Chosen Package</span>
            <span className="font-serif text-base font-bold text-forest-900 block mt-0.5">
              {packageTitle}
            </span>
          </div>

          <div className="p-3 bg-white/80 rounded-xl border border-[#E5DFD5]">
            <span className="text-[10px] uppercase tracking-wider text-mutedGray block">Guest Count</span>
            <span className="font-serif text-base font-bold text-forest-900 block mt-0.5">
              {guests} Expected Guests
            </span>
          </div>

          <div className="p-3 bg-white/80 rounded-xl border border-[#E5DFD5]">
            <span className="text-[10px] uppercase tracking-wider text-mutedGray block">Confirmed Tour</span>
            <span className="font-serif text-base font-bold text-forest-900 block mt-0.5">
              {tourInfo}
            </span>
          </div>

          <div className="p-3 bg-white/80 rounded-xl border border-[#E5DFD5]">
            <span className="text-[10px] uppercase tracking-wider text-mutedGray block">Tour Reference</span>
            <span className="font-mono text-sm font-bold text-forest-900 block mt-0.5">
              {bookingRef}
            </span>
          </div>
        </div>

        {/* Venue Location Line */}
        <p className="text-xs text-mutedGray italic mb-6">
          142 Riverstone Way, Hudson Valley, NY · Historic Glasshouse & English Lawn
        </p>

        {/* Buttons */}
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            className="flex-1 py-2.5 px-4 rounded-full bg-forest-700 hover:bg-forest-800 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition shadow-sm"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>Copied to Clipboard!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Summary for Partner / Parents</span>
              </>
            )}
          </button>

          <button
            onClick={handlePrint}
            className="py-2.5 px-4 rounded-full bg-white hover:bg-cream-100 text-forest-800 border border-hairline text-xs font-medium flex items-center justify-center gap-1.5 transition"
            title="Print or Save as PDF"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print</span>
          </button>
        </div>
      </div>
    </div>
  );
};
