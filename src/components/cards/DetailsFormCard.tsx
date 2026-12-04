import React, { useState } from 'react';
import { ShieldCheck, Heart, Mail, Phone, User, Send } from 'lucide-react';

interface DetailsFormCardProps {
  tourDate?: string;
  tourTime?: string;
  weddingDate?: string;
  guestCount: number;
  packageName?: string;
  onSubmit: (details: {
    coupleName: string;
    partnerName?: string;
    email: string;
    phone: string;
    guestCount: number;
    ceremonyPreference: string;
    notes?: string;
  }) => void;
}

export const DetailsFormCard: React.FC<DetailsFormCardProps> = ({
  tourDate,
  tourTime,
  weddingDate,
  guestCount,
  packageName,
  onSubmit,
}) => {
  const [coupleName, setCoupleName] = useState('');
  const [partnerName, setPartnerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState(guestCount);
  const [ceremonyPreference, setCeremonyPreference] = useState('Conservatory & Garden Lawn');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!coupleName.trim()) errs.coupleName = 'Please enter your name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = 'Please provide a valid email address.';
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 7) {
      errs.phone = 'Please provide a valid telephone number.';
    }
    if (guests < 10 || guests > 225) {
      errs.guests = 'Guest count must be between 10 and 225.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onSubmit({
        coupleName,
        partnerName: partnerName.trim() || undefined,
        email,
        phone,
        guestCount: guests,
        ceremonyPreference,
        notes: notes.trim() || undefined,
      });
    }, 600);
  };

  return (
    <div className="bg-white rounded-2xl p-5 border border-hairline shadow-sm my-3 text-left">
      <div className="pb-3 border-b border-hairline">
        <span className="text-[11px] uppercase tracking-wider text-antiqueGold font-medium">
          Step 2 of 2 · Reservation Details
        </span>
        <h3 className="font-serif text-2xl font-bold text-forest-800">
          Confirm Your Private Walkthrough
        </h3>
        <p className="text-xs text-mutedGray mt-0.5">
          {tourDate && tourTime
            ? `Tour reserved for ${tourDate} at ${tourTime}`
            : weddingDate
            ? `Holding 2027 date inquiry for ${weddingDate}`
            : 'Prepare your personalized tour and proposal packet'}
        </p>
      </div>

      {/* Privacy Guarantee Banner */}
      <div className="my-3 p-2.5 bg-cream-50 rounded-xl border border-hairline/60 flex items-center gap-2 text-[11px] text-mutedGray">
        <ShieldCheck className="w-4 h-4 text-forest-700 shrink-0" />
        <span>
          We value your privacy. Your information is used strictly to reserve your slot and send tour directions. No spam, ever.
        </span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-medium text-forest-800 block mb-1">
              Your Name <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <User className="w-3.5 h-3.5 text-mutedGray absolute left-3 top-3 pointer-events-none" />
              <input
                type="text"
                placeholder="e.g. Clara Montgomery"
                value={coupleName}
                onChange={(e) => setCoupleName(e.target.value)}
                className={`w-full pl-8 pr-3 py-2 text-xs bg-cream-50/50 rounded-lg border text-forest-900 focus:outline-none focus:ring-1 focus:ring-forest-700 ${
                  errors.coupleName ? 'border-red-400 bg-red-50/30' : 'border-hairline'
                }`}
              />
            </div>
            {errors.coupleName && <p className="text-[10px] text-red-500 mt-0.5">{errors.coupleName}</p>}
          </div>

          <div>
            <label className="text-xs font-medium text-forest-800 block mb-1">
              Partner's Name <span className="text-[11px] text-mutedGray">(Optional)</span>
            </label>
            <div className="relative">
              <Heart className="w-3.5 h-3.5 text-antiqueGold absolute left-3 top-3 pointer-events-none" />
              <input
                type="text"
                placeholder="e.g. Liam Vance"
                value={partnerName}
                onChange={(e) => setPartnerName(e.target.value)}
                className="w-full pl-8 pr-3 py-2 text-xs bg-cream-50/50 rounded-lg border border-hairline text-forest-900 focus:outline-none focus:ring-1 focus:ring-forest-700"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-medium text-forest-800 block mb-1">
              Email Address <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <Mail className="w-3.5 h-3.5 text-mutedGray absolute left-3 top-3 pointer-events-none" />
              <input
                type="email"
                placeholder="clara@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full pl-8 pr-3 py-2 text-xs bg-cream-50/50 rounded-lg border text-forest-900 focus:outline-none focus:ring-1 focus:ring-forest-700 ${
                  errors.email ? 'border-red-400 bg-red-50/30' : 'border-hairline'
                }`}
              />
            </div>
            {errors.email && <p className="text-[10px] text-red-500 mt-0.5">{errors.email}</p>}
          </div>

          <div>
            <label className="text-xs font-medium text-forest-800 block mb-1">
              Mobile Phone <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <Phone className="w-3.5 h-3.5 text-mutedGray absolute left-3 top-3 pointer-events-none" />
              <input
                type="tel"
                placeholder="(845) 555-0182"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={`w-full pl-8 pr-3 py-2 text-xs bg-cream-50/50 rounded-lg border text-forest-900 focus:outline-none focus:ring-1 focus:ring-forest-700 ${
                  errors.phone ? 'border-red-400 bg-red-50/30' : 'border-hairline'
                }`}
              />
            </div>
            {errors.phone && <p className="text-[10px] text-red-500 mt-0.5">{errors.phone}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-medium text-forest-800 block mb-1">
              Estimated Guest Count
            </label>
            <input
              type="number"
              min="10"
              max="225"
              value={guests}
              onChange={(e) => setGuests(parseInt(e.target.value, 10) || 0)}
              className="w-full px-3 py-2 text-xs bg-cream-50/50 rounded-lg border border-hairline text-forest-900 focus:outline-none focus:ring-1 focus:ring-forest-700"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-forest-800 block mb-1">
              Ceremony Preference
            </label>
            <select
              value={ceremonyPreference}
              onChange={(e) => setCeremonyPreference(e.target.value)}
              className="w-full px-2.5 py-2 text-xs bg-cream-50/50 rounded-lg border border-hairline text-forest-900 focus:outline-none focus:ring-1 focus:ring-forest-700"
            >
              <option value="Conservatory & Garden Lawn">Conservatory & Garden Lawn</option>
              <option value="Indoor Conservatory Only">Indoor Glass Conservatory Only</option>
              <option value="Weeping Willow Outdoor Lawn">Weeping Willow Outdoor Lawn</option>
            </select>
          </div>
        </div>

        <div>
          <label className="text-xs font-medium text-forest-800 block mb-1">
            Notes, questions, or ideas for your day <span className="text-[11px] text-mutedGray">(Optional)</span>
          </label>
          <textarea
            rows={2}
            placeholder="e.g. We love live jazz bands and are planning a garden cocktail hour..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full px-3 py-2 text-xs bg-cream-50/50 rounded-lg border border-hairline text-forest-900 focus:outline-none focus:ring-1 focus:ring-forest-700"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3 px-4 rounded-full bg-forest-700 hover:bg-forest-800 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-md disabled:opacity-60"
        >
          {isSubmitting ? (
            <span>Securing slot on estate calendar...</span>
          ) : (
            <>
              <Send className="w-3.5 h-3.5" />
              <span>Confirm Tour Booking & Reserve Slot</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};
