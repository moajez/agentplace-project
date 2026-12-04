import React, { useRef, useEffect } from 'react';
import { ChatMessage, BookingRecord } from '../types/agent';
import { VenuePackage, DayEstimate, PACKAGES } from '../data/knowledgeBase';
import { PackageCards } from './cards/PackageCards';
import { EstimateCard } from './cards/EstimateCard';
import { CalendarCard } from './cards/CalendarCard';
import { DetailsFormCard } from './cards/DetailsFormCard';
import { ConfirmationCard } from './cards/ConfirmationCard';
import { DayGlanceCard } from './cards/DayGlanceCard';
import { BookingLookupCard } from './cards/BookingLookupCard';
import { AddonCalculatorCard } from './cards/AddonCalculatorCard';
import { formatMessageText } from '../utils/formatText';
import { Sparkles, Calendar, Clock, RotateCcw, Volume2, Mic } from 'lucide-react';

interface ConciergeChatStreamProps {
  messages: ChatMessage[];
  isTyping: boolean;
  onSendMessage: (text: string, chip?: any) => void;
  onSelectPackage: (pkg: VenuePackage) => void;
  onProceedFromEstimate: (mode: 'wedding_date' | 'tour', guests: number) => void;
  onRequestProposal: (estimate: DayEstimate) => void;
  onSelectSlot: (date: string, time: string) => void;
  onSelectWeddingDate: (date: string, season: string) => void;
  onSubmitDetails: (details: any) => void;
  onRescheduleBooking: (booking: BookingRecord) => void;
  onCancelledBooking: (ref: string) => void;
  onResetChat: () => void;
  onOpenVoice: () => void;
  onSpeakMessage?: (text: string) => void;
}

export const ConciergeChatStream: React.FC<ConciergeChatStreamProps> = ({
  messages,
  isTyping,
  onSendMessage,
  onSelectPackage,
  onProceedFromEstimate,
  onRequestProposal,
  onSelectSlot,
  onSelectWeddingDate,
  onSubmitDetails,
  onRescheduleBooking,
  onCancelledBooking,
  onResetChat,
  onOpenVoice,
  onSpeakMessage,
}) => {
  const bottomAnchorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomAnchorRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  return (
    <div className="flex flex-col w-full h-full text-left">
      {/* Stream Controls Header */}
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#DDD6C7]/80 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-[#1C3024] text-amber-200 flex items-center justify-center text-xs shadow-2xs">
            ✦
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-serif text-lg font-normal text-[#1B291E]">
                Victoria
              </span>
              <span className="text-[10px] uppercase tracking-wider text-[#8A6F3B] font-semibold bg-cream-200/60 px-2 py-0.5 rounded-full">
                Estate Concierge
              </span>
            </div>
            <span className="text-[11px] text-[#556358] block">
              Grounded in 2027 availability & investment policies
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={onOpenVoice}
            className="h-8 px-3 rounded-full bg-[#EDE7DA] hover:bg-[#DDD6C7] text-[#1C3024] text-xs font-medium flex items-center gap-1.5 transition cursor-pointer"
            title="Switch to Voice Concierge"
          >
            <Mic className="w-3.5 h-3.5 text-[#1C3024]" />
            <span className="hidden sm:inline">Voice Mode</span>
          </button>

          <button
            onClick={onResetChat}
            className="h-8 w-8 rounded-full hover:bg-[#EDE7DA] text-[#556358] hover:text-[#1C3024] flex items-center justify-center transition cursor-pointer"
            title="Start new inquiry"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-1 sm:pr-2 pb-6">
        {messages.map((msg) => {
          const isUser = msg.role === 'user';

          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} animate-fadeIn`}
            >
              {isUser ? (
                // User Bubble
                <div className="max-w-[85%] bg-[#1C3024] text-white px-4 py-2.5 rounded-2xl rounded-tr-xs text-[13.5px] leading-relaxed shadow-2xs">
                  {msg.text}
                </div>
              ) : (
                // Agent Bubble & Embedded Interactive Cards
                <div className="max-w-full sm:max-w-[95%] w-full space-y-3">
                  <div className="bg-white/95 backdrop-blur-xs border border-[#DDD6C7] rounded-2xl rounded-tl-xs p-4 sm:p-5 shadow-xs text-[13.5px] text-[#1B291E] space-y-2.5">
                    {/* Source Tag Badge */}
                    <div className="flex items-center justify-between">
                      {msg.sourceTag && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FAF7F0] border border-[#DDD6C7] text-[10.5px] text-[#8A6F3B] font-medium">
                          ✦ {msg.sourceTag}
                        </span>
                      )}
                      {onSpeakMessage && (
                        <button
                          onClick={() => onSpeakMessage(msg.text)}
                          className="text-[#738075] hover:text-[#1C3024] transition p-1 rounded-full hover:bg-cream-100 ml-auto"
                          title="Listen to this reply"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    {/* Text Body */}
                    <div className="leading-relaxed whitespace-pre-line text-[#2B3F35]">
                      {formatMessageText(msg.text)}
                    </div>

                    {/* Chips Card */}
                    {msg.cardType === 'chips' && msg.cardData && (
                      <div className="flex flex-wrap gap-2 pt-2.5 border-t border-[#EFEBE0]">
                        {msg.cardData.map((c: any) => (
                          <button
                            key={c.id}
                            onClick={() => onSendMessage(c.label, c)}
                            className="px-3.5 py-1.5 rounded-full bg-[#FAF7F0] hover:bg-[#1C3024] text-[#1C3024] hover:text-white text-xs font-medium border border-[#DDD6C7] transition cursor-pointer shadow-2xs"
                          >
                            {c.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* 1. Package Picker Card */}
                  {msg.cardType === 'package_picker' && (
                    <PackageCards
                      packages={msg.cardData || PACKAGES}
                      onSelect={(pkg) => onSelectPackage(pkg)}
                    />
                  )}

                  {/* 2. Estimate Card */}
                  {msg.cardType === 'estimate_card' && msg.cardData && (
                    <EstimateCard
                      packageData={msg.cardData.package}
                      initialEstimate={msg.cardData.estimate}
                      initialGuests={msg.cardData.guestCount || 120}
                      onProceedToCalendar={(mode, guests) => onProceedFromEstimate(mode, guests)}
                      onRequestProposal={(est) => onRequestProposal(est)}
                    />
                  )}

                  {/* 3. Calendar Card */}
                  {msg.cardType === 'calendar_picker' && msg.cardData && (
                    <CalendarCard
                      mode={msg.cardData.mode || 'tour'}
                      initialMonth={msg.cardData.month ?? 8}
                      initialYear={msg.cardData.year ?? 2027}
                      onSelectSlot={(date, time) => onSelectSlot(date, time)}
                      onSelectWeddingDate={(date, season) => onSelectWeddingDate(date, season)}
                    />
                  )}

                  {/* 4. Details Form Card */}
                  {msg.cardType === 'details_form' && msg.cardData && (
                    <DetailsFormCard
                      tourDate={msg.cardData.tourDate}
                      tourTime={msg.cardData.tourTime}
                      weddingDate={msg.cardData.weddingDate}
                      guestCount={msg.cardData.guestCount || 120}
                      packageName={msg.cardData.packageName}
                      onSubmit={(details) => onSubmitDetails(details)}
                    />
                  )}

                  {/* 5. Confirmation Card */}
                  {msg.cardType === 'confirmation_card' && msg.cardData && (
                    <ConfirmationCard
                      booking={msg.cardData}
                      onReschedule={() => onRescheduleBooking(msg.cardData)}
                      onOpenGlanceCard={() => {}}
                    />
                  )}

                  {/* 6. Booking Lookup Card */}
                  {msg.cardType === 'booking_lookup_card' && msg.cardData && (
                    <BookingLookupCard
                      booking={msg.cardData}
                      onReschedule={(b) => onRescheduleBooking(b)}
                      onCancelled={(ref) => onCancelledBooking(ref)}
                    />
                  )}

                  {/* 7. Addon Calculator Card */}
                  {msg.cardType === 'addon_calculator' && (
                    <AddonCalculatorCard
                      initialPackageId={msg.cardData?.packageId}
                      guestCount={msg.cardData?.guestCount}
                      onSelectBooking={() => onProceedFromEstimate('tour', 120)}
                    />
                  )}
                </div>
              )}
            </div>
          );
        })}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex items-center gap-2 p-3 bg-white/70 border border-[#DDD6C7]/60 rounded-2xl w-fit text-xs text-[#556358] italic animate-pulse">
            <Sparkles className="w-3.5 h-3.5 text-amber-600 animate-spin" />
            <span>Victoria is referencing estate records & packages...</span>
          </div>
        )}

        <div ref={bottomAnchorRef} />
      </div>
    </div>
  );
};
