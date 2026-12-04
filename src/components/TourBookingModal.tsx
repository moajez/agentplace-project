import React, { useState } from 'react';
import { CalendarCard } from './cards/CalendarCard';
import { DetailsFormCard } from './cards/DetailsFormCard';
import { ConfirmationCard } from './cards/ConfirmationCard';
import { DayGlanceCard } from './cards/DayGlanceCard';
import { VenuePackage, PACKAGES } from '../data/knowledgeBase';
import { BookingRecord } from '../types/agent';
import { X, Calendar as CalIcon, CheckCircle2, ArrowLeft } from 'lucide-react';

interface TourBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPackage?: VenuePackage;
}

export const TourBookingModal: React.FC<TourBookingModalProps> = ({
  isOpen,
  onClose,
  initialPackage,
}) => {
  const [step, setStep] = useState<'calendar' | 'details' | 'confirmed'>('calendar');
  const [selectedPackage, setSelectedPackage] = useState<VenuePackage>(initialPackage || PACKAGES[0]);
  const [selectedDate, setSelectedDate] = useState<string>('2027-09-18');
  const [selectedSlot, setSelectedSlot] = useState<string>('10:00 AM');
  const [currentBooking, setCurrentBooking] = useState<BookingRecord | undefined>(undefined);
  const [showGlanceCard, setShowGlanceCard] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSelectSlot = (date: string, time: string) => {
    setSelectedDate(date);
    setSelectedSlot(time);
    setStep('details');
  };

  const handleFormSubmit = (details: {
    coupleName: string;
    partnerName?: string;
    email: string;
    phone: string;
    guestCount: number;
    ceremonyPreference: string;
    notes?: string;
  }) => {
    const refCode = `HH-${Math.floor(1000 + Math.random() * 9000)}`;
    const newBooking: BookingRecord = {
      reference: refCode,
      type: 'tour',
      coupleName: details.coupleName,
      partnerName: details.partnerName,
      email: details.email,
      phone: details.phone,
      guestCount: details.guestCount,
      packageId: selectedPackage.id,
      packageName: selectedPackage.name,
      tourDate: selectedDate,
      tourTime: selectedSlot,
      notes: details.notes,
      createdAt: new Date().toISOString(),
    };
    setCurrentBooking(newBooking);
    setStep('confirmed');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-forest-900/60 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-[#FAF7F0] border border-[#DDD6C7] rounded-3xl p-5 sm:p-7 shadow-2xl text-left max-h-[92vh] overflow-y-auto">
        {/* Top Header */}
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#DDD6C7]">
          <div className="flex items-center gap-2">
            {step === 'details' && (
              <button
                onClick={() => setStep('calendar')}
                className="p-1 rounded-full hover:bg-cream-200 text-[#1B291E] mr-1"
                title="Back to Calendar"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <div>
              <span className="text-[10px] uppercase tracking-wider text-[#8A7961] font-semibold block">
                {step === 'calendar' ? 'Step 1 of 2 · Date & Tour Slot' : step === 'details' ? 'Step 2 of 2 · Contact Details' : 'Tour Confirmed'}
              </span>
              <h2 className="font-serif text-2xl font-bold text-[#1B291E]">
                {step === 'calendar' ? 'Select Tour Date & Time' : step === 'details' ? 'Your Information' : 'Walkthrough Reserved!'}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-forest-800 hover:text-forest-950 rounded-full hover:bg-cream-200 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step 1: Calendar View */}
        {step === 'calendar' && (
          <CalendarCard
            mode="tour"
            initialMonth={8}
            initialYear={2027}
            onSelectSlot={handleSelectSlot}
            onSelectWeddingDate={(d) => setSelectedDate(d)}
          />
        )}

        {/* Step 2: Details Form */}
        {step === 'details' && (
          <DetailsFormCard
            tourDate={selectedDate}
            tourTime={selectedSlot}
            guestCount={120}
            packageName={selectedPackage.name}
            onSubmit={handleFormSubmit}
          />
        )}

        {/* Step 3: Confirmed Card */}
        {step === 'confirmed' && currentBooking && (
          <div>
            <ConfirmationCard
              booking={currentBooking}
              onReschedule={() => setStep('calendar')}
              onOpenGlanceCard={() => setShowGlanceCard(true)}
            />
            <div className="mt-4 text-center">
              <button
                onClick={onClose}
                className="py-2.5 px-6 rounded-full bg-[#1C3024] hover:bg-[#14241B] text-white text-xs font-semibold shadow-xs"
              >
                Done · Return to Overview
              </button>
            </div>
          </div>
        )}

        {showGlanceCard && (
          <DayGlanceCard
            booking={currentBooking}
            onClose={() => setShowGlanceCard(false)}
          />
        )}
      </div>
    </div>
  );
};
