import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { BookingRecord } from '../../types/agent';
import { downloadICS, generateICS, getGoogleCalendarUrl } from '../../services/calendarService';
import { VENUE_INFO } from '../../data/knowledgeBase';
import {
  CheckCircle2,
  Calendar,
  MapPin,
  Clock,
  Share2,
  Download,
  CalendarPlus,
  RefreshCw,
  Sparkles,
  ExternalLink,
  Copy,
  Check,
} from 'lucide-react';

interface ConfirmationCardProps {
  booking: BookingRecord;
  onReschedule: () => void;
  onOpenGlanceCard: () => void;
}

export const ConfirmationCard: React.FC<ConfirmationCardProps> = ({
  booking,
  onReschedule,
  onOpenGlanceCard,
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Elegant gold and forest green celebratory confetti
    try {
      confetti({
        particleCount: 75,
        spread: 60,
        origin: { y: 0.65 },
        colors: ['#8A6F3B', '#D4B26F', '#243629', '#E8EFEA'],
      });
    } catch (e) {
      // ignore
    }
  }, []);

  const handleDownloadICS = () => {
    const eventDate = booking.tourDate ? new Date(`${booking.tourDate}T10:00:00`) : new Date();
    const icsContent = generateICS({
      title: `Private Tour at Hollis Hall Conservatory (${booking.reference})`,
      description: `Private wedding venue walkthrough for ${booking.coupleName}. Reference: ${booking.reference}.\nAddress: ${VENUE_INFO.address}\nPhone: ${VENUE_INFO.phone}`,
      location: VENUE_INFO.address,
      startDate: eventDate,
      durationMinutes: 45,
    });
    downloadICS(`hollis-hall-tour-${booking.reference}.ics`, icsContent);
  };

  const handleGoogleCalendar = () => {
    const eventDate = booking.tourDate ? new Date(`${booking.tourDate}T10:00:00`) : new Date();
    const url = getGoogleCalendarUrl({
      title: `Private Tour at Hollis Hall Conservatory (${booking.reference})`,
      description: `Private wedding venue walkthrough for ${booking.coupleName}. Reference: ${booking.reference}.\nAddress: ${VENUE_INFO.address}\nPhone: ${VENUE_INFO.phone}`,
      location: VENUE_INFO.address,
      startDate: eventDate,
      durationMinutes: 45,
    });
    window.open(url, '_blank');
  };

  const handleShare = () => {
    const shareText = `💍 Our Hollis Hall Conservatory Tour is confirmed!\nDate: ${booking.tourDate} at ${booking.tourTime}\nBooking Reference: ${booking.reference}\nLocation: ${VENUE_INFO.address}\nExcited to walk through the glasshouse and gardens!`;

    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-5 border border-forest-500/30 shadow-md my-3 text-left relative overflow-hidden">
      {/* Decorative top ribbon */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-antiqueGold-light via-forest-700 to-antiqueGold" />

      {/* Confirmation Badge */}
      <div className="flex items-center justify-between pb-3 border-b border-hairline mt-1">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-forest-100 flex items-center justify-center text-forest-700">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] uppercase tracking-wider text-antiqueGold font-semibold">
              Tour Confirmed & Slot Reserved
            </span>
            <h3 className="font-serif text-2xl font-bold text-forest-800">
              We look forward to meeting you!
            </h3>
          </div>
        </div>
        <div className="text-right">
          <span className="text-[10px] text-mutedGray block uppercase tracking-wider">Reference</span>
          <span className="font-mono text-sm font-bold text-forest-900 bg-cream-100 px-2 py-0.5 rounded border border-hairline">
            {booking.reference}
          </span>
        </div>
      </div>

      {/* Key Tour Details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4 p-3.5 bg-cream-50/80 rounded-xl border border-hairline/70 text-xs">
        <div className="flex items-start gap-2.5">
          <Calendar className="w-4 h-4 text-forest-700 shrink-0 mt-0.5" />
          <div>
            <span className="text-mutedGray block text-[11px]">Tour Date & Time</span>
            <span className="font-semibold text-forest-900">
              {booking.tourDate || 'Selected Day'} · {booking.tourTime || '10:00 AM'}
            </span>
          </div>
        </div>

        <div className="flex items-start gap-2.5">
          <MapPin className="w-4 h-4 text-forest-700 shrink-0 mt-0.5" />
          <div>
            <span className="text-mutedGray block text-[11px]">Venue Address</span>
            <span className="font-semibold text-forest-900">{VENUE_INFO.address}</span>
          </div>
        </div>
      </div>

      {/* What to Expect */}
      <div className="mb-4 text-xs space-y-1.5">
        <span className="text-xs font-semibold text-forest-800 block mb-1">
          What to expect during your visit:
        </span>
        <div className="flex items-center gap-2 text-mutedGray">
          <Check className="w-3.5 h-3.5 text-antiqueGold shrink-0" />
          <span>Private 45-minute guided walkthrough of the conservatory & weeping willow lawn</span>
        </div>
        <div className="flex items-center gap-2 text-mutedGray">
          <Check className="w-3.5 h-3.5 text-antiqueGold shrink-0" />
          <span>Complimentary chilled Hudson Valley sparkling wine tasting upon arrival</span>
        </div>
        <div className="flex items-center gap-2 text-mutedGray">
          <Check className="w-3.5 h-3.5 text-antiqueGold shrink-0" />
          <span>Take-home 2027 physical lookbook and itemized printed proposal folder</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-3 border-t border-hairline">
        {/* Calendar actions */}
        <div className="flex gap-1.5">
          <button
            onClick={handleDownloadICS}
            className="flex-1 py-2 px-3 bg-cream-100 hover:bg-forest-700 hover:text-white text-forest-800 border border-hairline rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-all"
            title="Download iCal .ics calendar file"
          >
            <Download className="w-3.5 h-3.5" />
            <span>.ICS File</span>
          </button>
          <button
            onClick={handleGoogleCalendar}
            className="flex-1 py-2 px-3 bg-cream-100 hover:bg-forest-700 hover:text-white text-forest-800 border border-hairline rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-all"
            title="Add directly to Google Calendar"
          >
            <CalendarPlus className="w-3.5 h-3.5" />
            <span>Google Cal</span>
          </button>
        </div>

        {/* Share & Reschedule */}
        <div className="flex gap-1.5">
          <button
            onClick={handleShare}
            className="flex-1 py-2 px-3 bg-cream-100 hover:bg-cream-200 text-forest-800 border border-hairline rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-all"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700 font-semibold">Copied!</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5" />
                <span>Share with Partner</span>
              </>
            )}
          </button>
          <button
            onClick={onReschedule}
            className="p-2 bg-cream-100 hover:bg-cream-200 text-mutedGray hover:text-forest-800 border border-hairline rounded-lg text-xs flex items-center justify-center transition"
            title="Reschedule or cancel"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Keepsake card trigger */}
      <div className="mt-3 pt-3 border-t border-hairline/60 flex items-center justify-between">
        <button
          onClick={onOpenGlanceCard}
          className="text-xs text-antiqueGold hover:text-antiqueGold-dark font-medium flex items-center gap-1 hover:underline"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>View “Your Day at a Glance” Keepsake Card →</span>
        </button>
        <span className="text-[11px] text-mutedGray">Confirmation email sent to {booking.email}</span>
      </div>
    </div>
  );
};
