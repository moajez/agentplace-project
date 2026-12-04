import React, { useState } from 'react';
import { BookingRecord } from '../../types/agent';
import {
  Calendar,
  Clock,
  User,
  Mail,
  Phone,
  Sparkles,
  Download,
  CalendarPlus,
  Share2,
  Trash2,
  CheckCircle2,
  ArrowRight,
  RefreshCw,
} from 'lucide-react';
import {
  generateICS,
  downloadICS,
  getGoogleCalendarUrl,
  cancelBooking,
} from '../../services/calendarService';
import { VENUE_INFO } from '../../data/knowledgeBase';

interface BookingLookupCardProps {
  booking: BookingRecord;
  onReschedule: (booking: BookingRecord) => void;
  onCancelled: (reference: string) => void;
}

export const BookingLookupCard: React.FC<BookingLookupCardProps> = ({
  booking,
  onReschedule,
  onCancelled,
}) => {
  const [copied, setCopied] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);
  const [cancelled, setCancelled] = useState(false);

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

  const handleConfirmCancel = () => {
    cancelBooking(booking.reference);
    setCancelled(true);
    setTimeout(() => {
      onCancelled(booking.reference);
    }, 1200);
  };

  if (cancelled) {
    return (
      <div className="bg-white rounded-2xl p-5 border border-red-200 shadow-sm my-3 text-left">
        <div className="flex items-center gap-2 text-red-700">
          <CheckCircle2 className="w-5 h-5" />
          <span className="font-semibold text-sm">
            Reservation {booking.reference} has been cancelled.
          </span>
        </div>
        <p className="text-xs text-mutedGray mt-1">
          Your tour slot has been released back into availability. You can book a new walkthrough whenever you are ready.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-5 border border-forest-500/30 shadow-md my-3 text-left relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-antiqueGold-light via-forest-700 to-antiqueGold" />

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between pb-3 border-b border-hairline mt-1 gap-2">
        <div>
          <span className="text-[10px] uppercase tracking-wider text-antiqueGold font-semibold">
            Active Estate Reservation
          </span>
          <h3 className="font-serif text-2xl font-bold text-forest-800">
            {booking.coupleName} {booking.partnerName ? `& ${booking.partnerName}` : ''}
          </h3>
        </div>
        <div className="text-right">
          <span className="text-[10px] text-mutedGray uppercase tracking-wider block">Reference Code</span>
          <span className="font-mono text-sm font-bold text-forest-900 bg-cream-100 px-2.5 py-1 rounded-md border border-hairline inline-block">
            {booking.reference}
          </span>
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4 p-3.5 bg-cream-50 rounded-xl border border-hairline/60 text-xs">
        <div className="flex items-start gap-2.5">
          <Calendar className="w-4 h-4 text-forest-700 shrink-0 mt-0.5" />
          <div>
            <span className="text-mutedGray block text-[11px]">Tour Date</span>
            <span className="font-semibold text-forest-900">
              {booking.tourDate || 'Date to be confirmed'}
            </span>
          </div>
        </div>

        <div className="flex items-start gap-2.5">
          <Clock className="w-4 h-4 text-forest-700 shrink-0 mt-0.5" />
          <div>
            <span className="text-mutedGray block text-[11px]">Walkthrough Time</span>
            <span className="font-semibold text-forest-900">
              {booking.tourTime || '10:00 AM (45 mins)'}
            </span>
          </div>
        </div>

        <div className="flex items-start gap-2.5">
          <User className="w-4 h-4 text-forest-700 shrink-0 mt-0.5" />
          <div>
            <span className="text-mutedGray block text-[11px]">Estimated Guests</span>
            <span className="font-semibold text-forest-900">
              {booking.guestCount} guests
            </span>
          </div>
        </div>

        <div className="flex items-start gap-2.5">
          <Mail className="w-4 h-4 text-forest-700 shrink-0 mt-0.5" />
          <div>
            <span className="text-mutedGray block text-[11px]">Confirmation Contact</span>
            <span className="font-semibold text-forest-900 truncate block max-w-[170px]">
              {booking.email}
            </span>
          </div>
        </div>
      </div>

      {booking.notes && (
        <div className="text-xs text-[#556358] bg-white p-2.5 rounded-lg border border-hairline/70 mb-3 italic">
          "{booking.notes}"
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-hairline text-xs">
        <button
          onClick={() => onReschedule(booking)}
          className="px-3.5 py-1.5 rounded-full bg-[#1C3024] hover:bg-[#14241B] text-white font-medium flex items-center gap-1.5 transition cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reschedule Date / Time</span>
        </button>

        <button
          onClick={handleGoogleCalendar}
          className="px-3 py-1.5 rounded-full bg-white hover:bg-cream-100 text-forest-800 border border-hairline font-medium flex items-center gap-1.5 transition cursor-pointer"
        >
          <CalendarPlus className="w-3.5 h-3.5 text-forest-700" />
          <span>Google Cal</span>
        </button>

        <button
          onClick={handleDownloadICS}
          className="px-3 py-1.5 rounded-full bg-white hover:bg-cream-100 text-forest-800 border border-hairline font-medium flex items-center gap-1.5 transition cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 text-forest-700" />
          <span>Download .ICS</span>
        </button>

        <button
          onClick={handleShare}
          className="px-3 py-1.5 rounded-full bg-white hover:bg-cream-100 text-forest-800 border border-hairline font-medium flex items-center gap-1.5 transition cursor-pointer"
        >
          <Share2 className="w-3.5 h-3.5 text-forest-700" />
          <span>{copied ? 'Copied Link!' : 'Share'}</span>
        </button>

        {!isCancelling ? (
          <button
            onClick={() => setIsCancelling(true)}
            className="px-2.5 py-1.5 rounded-full text-red-600 hover:bg-red-50 text-[11px] font-medium ml-auto transition cursor-pointer"
          >
            Cancel Tour
          </button>
        ) : (
          <div className="flex items-center gap-1.5 ml-auto">
            <span className="text-[11px] text-red-600 font-medium">Confirm cancel?</span>
            <button
              onClick={handleConfirmCancel}
              className="px-2 py-1 rounded bg-red-600 text-white text-[11px] hover:bg-red-700 transition"
            >
              Yes
            </button>
            <button
              onClick={() => setIsCancelling(false)}
              className="px-2 py-1 rounded bg-gray-200 text-gray-800 text-[11px] hover:bg-gray-300 transition"
            >
              No
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
