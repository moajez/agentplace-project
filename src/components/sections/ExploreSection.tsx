import React from 'react';
import { Users, ArrowRight } from 'lucide-react';

interface ExploreSectionProps {
  onStartPlanning: () => void;
  onWatchTour: () => void;
}

export const ExploreSection: React.FC<ExploreSectionProps> = ({
  onStartPlanning,
  onWatchTour,
}) => {
  const spaces = [
    {
      name: "The 1890 Glass Conservatory",
      tagline: "Historic iron-and-glass architecture with 24-foot vaulted ceilings",
      capacity: "Up to 225 seated guests",
      description: "Our crown jewel: a sun-drenched Victorian glasshouse surrounded by towering tropical palms, limestone floors, and year-round climate control for romantic ceremonies and dining under the stars.",
      image: "/conservatory.jpg",
      features: ["360° Botanical views", "Heated & climate controlled", "Limestone floors", "Direct terrace access"],
    },
    {
      name: "The Weeping Willow Lawn",
      tagline: "Lush botanical ceremony grounds overlooking reflecting waters",
      capacity: "Up to 225 ceremony guests",
      description: "Framed by century-old weeping willows and perennial gardens, this manicured English lawn offers an enchanting outdoor backdrop for open-air vows and cocktail receptions.",
      image: "/space-lawn.jpg",
      features: ["Ceremony arbor ready", "Stone guest walkway", "Reflecting pond", "45-min rain backup plan"],
    },
    {
      name: "Stone Veranda & Sunset Terraces",
      tagline: "Al fresco cocktail hour with copper fire pits and bistro lights",
      capacity: "Up to 200 cocktail guests",
      description: "Hand-laid Hudson Valley bluestone terrace ideal for golden-hour hors d'oeuvres, acoustic jazz, and late-night stargazing around artisan copper fire features.",
      image: "/space-terrace.jpg",
      features: ["Bistro string lighting", "Copper fire pits", "Outdoor bar staging", "Sunset golden hour view"],
    },
    {
      name: "Bridal Cottage & Groom's Quarters",
      tagline: "Two private morning prep sanctuaries for unhurried celebrations",
      capacity: "Private wedding party suites",
      description: "Sunlit suites featuring full salon vanity stations, private restrooms, plush lounge seating, refreshment bar, and private garden terraces for morning champagne toasts.",
      image: "/space-suite.jpg",
      features: ["3 Lighted vanity stations", "Private en-suite bath", "Mimosa & espresso bar", "Garden patio access"],
    },
  ];

  return (
    <div className="w-full space-y-8 animate-fadeIn py-2">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2.5">
        <div className="flex items-center justify-center gap-2 text-[#738075]">
          <div className="w-5 h-px bg-[#738075]" />
          <span className="text-[11px] uppercase tracking-[0.25em] font-medium">
            ESTATE SPACES & GROUNDS
          </span>
          <div className="w-5 h-px bg-[#738075]" />
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl text-[#1B291E] font-normal tracking-tight">
          A Century of Botanical Splendor
        </h2>
        <p className="text-[16px] sm:text-[16.5px] text-[#556358] leading-relaxed">
          Situated on 14 private acres in the Hudson Valley, Hollis Hall seamlessly blends Victorian architectural elegance with modern luxury hospitality.
        </p>
      </div>

      {/* Spaces Grid (Compact, elegant card size with smaller image aspect ratio) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
        {spaces.map((space, idx) => (
          <div
            key={idx}
            className="bg-white/85 border border-[#DDD6C7] rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
          >
            <div>
              {/* Image Container - Sized smaller and more compact */}
              <div className="relative h-[180px] sm:h-[195px] w-full overflow-hidden bg-cream-200">
                <img
                  src={space.image}
                  alt={space.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-104"
                />
                {/* Floating Capacity Pill */}
                <div className="absolute top-3 left-3 bg-[#FAF7F0]/95 backdrop-blur-sm border border-[#DDD6C7] px-3 py-1 rounded-full text-xs font-medium text-[#1B291E] shadow-2xs">
                  {space.capacity}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6">
                <h3 className="font-serif text-2xl sm:text-[26px] font-bold text-[#1B291E]">
                  {space.name}
                </h3>
                <p className="text-[13px] text-[#8A7961] font-medium mt-0.5 mb-2.5">
                  {space.tagline}
                </p>
                <p className="text-[14.5px] sm:text-[15px] text-[#556358] leading-[1.65] mb-4">
                  {space.description}
                </p>

                {/* Features Row */}
                <div className="grid grid-cols-2 gap-x-2 gap-y-2 pt-3 border-t border-[#EFEBE0]">
                  {space.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-2 text-[13px] sm:text-[13.5px] text-[#3D4B40]">
                      <span className="text-[#8A6F3B] font-bold text-sm">✓</span>
                      <span className="truncate">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Button */}
            <div className="px-5 sm:px-6 pb-5 pt-0">
              <button
                onClick={onStartPlanning}
                className="w-full py-2.5 px-4 rounded-full bg-[#FAF7F0] hover:bg-[#1C3024] hover:text-white text-[#1C3024] border border-[#DDD6C7] text-[13px] font-semibold flex items-center justify-center gap-1.5 transition shadow-2xs cursor-pointer"
              >
                <span>Check Dates for {space.name.split(' ')[1]}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Walkthrough Banner */}
      <div className="bg-[#FAF7F0] border border-[#DDD6C7] rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
        <div>
          <h4 className="font-serif text-2xl sm:text-[26px] font-bold text-[#1B291E]">
            Experience the Estate in Person
          </h4>
          <p className="text-[14px] sm:text-[14.5px] text-[#556358] mt-1 leading-relaxed">
            Private 45-minute guided tours are available Wednesday through Sunday with champagne greeting.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onWatchTour}
            className="py-3 px-5 rounded-full bg-white hover:bg-cream-100 text-[#1C3024] border border-[#DDD6C7] text-[13.5px] font-medium transition cursor-pointer"
          >
            Watch Video Walkthrough
          </button>
          <button
            onClick={onStartPlanning}
            className="py-3 px-6 rounded-full bg-[#1C3024] hover:bg-[#14241B] text-white text-[13.5px] font-semibold transition shadow-sm cursor-pointer"
          >
            Schedule Private Tour →
          </button>
        </div>
      </div>
    </div>
  );
};
