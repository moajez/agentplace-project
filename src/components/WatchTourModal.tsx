import React from 'react';
import { X, Play, Volume2, Sparkles, MapPin, Clock, Users } from 'lucide-react';
import { VENUE_INFO } from '../data/knowledgeBase';

interface WatchTourModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartPlanning: () => void;
}

export const WatchTourModal: React.FC<WatchTourModalProps> = ({
  isOpen,
  onClose,
  onStartPlanning,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-forest-900/60 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-[#FAF7F0] border border-[#DDD6C7] rounded-3xl p-6 shadow-2xl text-left overflow-hidden">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-forest-800 hover:text-forest-950 rounded-full hover:bg-cream-200 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div className="mb-4">
          <span className="text-[10.5px] uppercase tracking-[0.25em] text-[#8A7961] font-semibold">
            Virtual Estate Walkthrough
          </span>
          <h2 className="font-serif text-3xl font-normal text-[#1B291E] mt-0.5">
            Touring Hollis Hall Conservatory
          </h2>
          <p className="text-xs text-[#556358] mt-1">
            Experience our 1890 iron-and-glass conservatory, weeping willow ceremony lawn, and stone terrace.
          </p>
        </div>

        {/* Video / Photo Preview Stage */}
        <div className="relative w-full aspect-16/9 rounded-2xl overflow-hidden shadow-sm bg-forest-900 group">
          <img
            src="/conservatory.jpg"
            alt="Hollis Hall Conservatory grounds"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex flex-col justify-between p-4">
            <div className="flex justify-between items-center text-white/90 text-xs">
              <span className="px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-sm border border-white/20">
                1890 Conservatory & Gardens
              </span>
              <span className="text-[11px] opacity-80">4K Architectural Tour</span>
            </div>

            <div className="flex items-center justify-center">
              <div className="w-14 h-14 rounded-full bg-white/90 hover:bg-white text-forest-900 flex items-center justify-center shadow-lg transition active:scale-95 cursor-pointer">
                <Play className="w-6 h-6 ml-1 fill-forest-900 text-forest-900" />
              </div>
            </div>

            <div className="flex items-center justify-between text-white text-xs">
              <div className="flex items-center gap-4 text-[11px]">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-amber-300" /> 2:30 Overview
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-amber-300" /> Hudson Valley, NY
                </span>
              </div>
              <span className="text-[11px] text-white/80">Ambient Garden Audio</span>
            </div>
          </div>
        </div>

        {/* Highlights Row */}
        <div className="grid grid-cols-3 gap-2.5 my-4 text-xs">
          <div className="p-2.5 bg-white rounded-xl border border-[#E5DFD5]">
            <span className="text-[10px] uppercase text-[#6B7280] block">Capacity</span>
            <span className="font-semibold text-forest-900 mt-0.5 block">Up to 225 Guests</span>
          </div>
          <div className="p-2.5 bg-white rounded-xl border border-[#E5DFD5]">
            <span className="text-[10px] uppercase text-[#6B7280] block">Weather Plan</span>
            <span className="font-semibold text-forest-900 mt-0.5 block">45-min Guarantee</span>
          </div>
          <div className="p-2.5 bg-white rounded-xl border border-[#E5DFD5]">
            <span className="text-[10px] uppercase text-[#6B7280] block">Exclusivity</span>
            <span className="font-semibold text-forest-900 mt-0.5 block">One Wedding / Day</span>
          </div>
        </div>

        {/* CTA */}
        <div className="flex items-center justify-between pt-3 border-t border-[#DDD6C7]">
          <p className="text-xs text-[#556358] italic">
            Schedule a private in-person walkthrough with champagne greeting.
          </p>
          <button
            onClick={() => {
              onClose();
              onStartPlanning();
            }}
            className="py-2.5 px-5 rounded-full bg-[#1C3024] hover:bg-[#14241B] text-white text-xs font-semibold flex items-center gap-1.5 transition shadow-sm"
          >
            <span>Start Planning Tour</span>
            <span>→</span>
          </button>
        </div>
      </div>
    </div>
  );
};
