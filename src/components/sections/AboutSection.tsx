import React from 'react';
import { VENUE_INFO, FAQ_LIST } from '../../data/knowledgeBase';
import { ShieldCheck, CloudRain, Utensils, Clock, Heart, MapPin, Phone, Mail, ArrowRight } from 'lucide-react';

interface AboutSectionProps {
  onStartPlanning: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onStartPlanning }) => {
  const commitments = [
    {
      icon: CloudRain,
      title: "Guaranteed Rain Plan",
      desc: "Our 45-minute turnover guarantee transitions your vows seamlessly into the heated 1890 Glass Conservatory. You never lose the botanical garden feel.",
    },
    {
      icon: Utensils,
      title: "BYO Alcohol & Zero Corkage",
      desc: "Provide your own beer, wine, and spirits with zero corkage fees. Simply poured by licensed, insured bartenders for guest safety.",
    },
    {
      icon: Heart,
      title: "One Wedding Per Day",
      desc: "Complete 14-acre private exclusivity. No overlapping couples, rushed morning preparations, or shared bridal lounges.",
    },
    {
      icon: ShieldCheck,
      title: "100% ADA Compliant",
      desc: "Gentle stone ramps, accessible restrooms, and dedicated concierge golf carts ensure comfort for grandparents and mobility-assisted guests.",
    },
  ];

  return (
    <div className="w-full space-y-10 animate-fadeIn py-4 text-left">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="flex items-center justify-center gap-2 text-[#738075]">
          <div className="w-5 h-px bg-[#738075]" />
          <span className="text-[11px] uppercase tracking-[0.25em] font-medium">
            HERITAGE & POLICIES
          </span>
          <div className="w-5 h-px bg-[#738075]" />
        </div>
        <h2 className="font-serif text-4xl sm:text-5xl text-[#1B291E] font-normal tracking-tight">
          Where History Meets Celebration
        </h2>
        <p className="text-[16px] sm:text-[16.5px] text-[#556358] leading-relaxed">
          Erected in 1890 by botanical enthusiasts, Hollis Hall was conceived as a private horticultural sanctuary. Today, we welcome couples to write their opening chapter in this living glass landmark.
        </p>
      </div>

      {/* Core Commitments Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {commitments.map((c, i) => {
          const Icon = c.icon;
          return (
            <div key={i} className="p-5 sm:p-6 bg-white/80 border border-[#DDD6C7] rounded-2xl flex flex-col justify-between shadow-2xs">
              <div>
                <div className="w-11 h-11 rounded-xl bg-[#EDE7DA] text-[#1C3024] flex items-center justify-center mb-3.5">
                  <Icon className="w-5 h-5 stroke-[1.8]" />
                </div>
                <h3 className="font-serif text-xl sm:text-[22px] font-bold text-[#1B291E] mb-2">
                  {c.title}
                </h3>
                <p className="text-[13.5px] sm:text-[14px] text-[#556358] leading-relaxed">
                  {c.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Frequently Asked Questions Accordion Grid */}
      <div className="bg-white/85 border border-[#DDD6C7] rounded-3xl p-6 sm:p-8">
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1B291E] mb-6 border-b border-[#DDD6C7] pb-3">
          Frequently Answered Questions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FAQ_LIST.slice(0, 6).map((faq, idx) => (
            <div key={idx} className="space-y-2">
              <span className="text-[14.5px] sm:text-[15px] font-bold text-[#1C3024] block">
                {faq.question}
              </span>
              <p className="text-[13.5px] sm:text-[14px] text-[#556358] leading-relaxed">
                {faq.answer}
              </p>
              <span className="text-[11px] text-[#8A7961] italic block pt-0.5">
                ✦ {faq.source}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Location & Contact Bar */}
      <div className="bg-[#FAF7F0] border border-[#DDD6C7] rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <h4 className="font-serif text-2xl sm:text-3xl font-bold text-[#1B291E]">
            Visit Hollis Hall Conservatory
          </h4>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-[13.5px] text-[#556358]">
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#1C3024]" />
              {VENUE_INFO.address}
            </span>
            <span className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#1C3024]" />
              {VENUE_INFO.phone}
            </span>
            <span className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#1C3024]" />
              {VENUE_INFO.email}
            </span>
          </div>
        </div>

        <button
          onClick={onStartPlanning}
          className="py-3 px-6 rounded-full bg-[#1C3024] hover:bg-[#14241B] text-white text-[13.5px] font-semibold flex items-center gap-2 transition shadow-sm cursor-pointer shrink-0"
        >
          <span>Schedule Tour Walkthrough</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
