import React from 'react';
import { VenuePackage } from '../../data/knowledgeBase';
import { Check, Users, ArrowRight } from 'lucide-react';

interface PackageCardsProps {
  packages: VenuePackage[];
  selectedId?: string;
  onSelect: (pkg: VenuePackage) => void;
}

export const PackageCards: React.FC<PackageCardsProps> = ({ packages, selectedId, onSelect }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 my-3">
      {packages.map((pkg) => {
        const isSelected = selectedId === pkg.id;
        return (
          <div
            key={pkg.id}
            className={`flex flex-col justify-between p-4 rounded-xl transition-all duration-200 border text-left ${
              isSelected
                ? 'bg-white border-forest-700 shadow-md ring-1 ring-forest-700'
                : 'bg-white/90 hover:bg-white border-hairline hover:border-forest-500/50 hover:shadow-sm'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-forest-50 text-forest-700 border border-forest-100">
                  <Users className="w-3 h-3" />
                  {pkg.guestRange}
                </span>
                <span className="text-xs uppercase tracking-wider text-antiqueGold font-medium">
                  2027 Estimate
                </span>
              </div>

              <h4 className="font-serif text-xl font-semibold text-forest-800 leading-snug">
                {pkg.name}
              </h4>
              <p className="text-xs text-mutedGray mt-0.5 line-clamp-2">
                {pkg.tagline}
              </p>

              <div className="mt-3 pb-3 border-b border-hairline/70">
                <span className="text-xs text-mutedGray uppercase tracking-wider">From</span>
                <div className="text-2xl font-serif font-bold text-forest-800">
                  ${pkg.startingPrice.toLocaleString()}
                  <span className="text-xs font-sans font-normal text-mutedGray"> / venue</span>
                </div>
              </div>

              <ul className="mt-3 space-y-1.5">
                {pkg.inclusions.slice(0, 4).map((inc, idx) => (
                  <li key={idx} className="flex items-start gap-1.5 text-xs text-forest-700">
                    <Check className="w-3.5 h-3.5 text-antiqueGold shrink-0 mt-0.5" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => onSelect(pkg)}
              className={`mt-4 w-full py-2 px-3 rounded-full text-xs font-medium flex items-center justify-center gap-1.5 transition-all ${
                isSelected
                  ? 'bg-forest-700 text-white shadow-sm'
                  : 'bg-cream-100 hover:bg-forest-700 hover:text-white text-forest-700 border border-hairline'
              }`}
            >
              <span>{isSelected ? 'Selected Package' : 'Explore This Package'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
