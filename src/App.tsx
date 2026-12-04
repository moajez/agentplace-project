import React, { useState, useRef, useEffect } from 'react';
import { WeddingIntroOverlay } from './components/WeddingIntroOverlay';
import { FoliageShadows } from './components/FoliageShadows';
import { WatchTourModal } from './components/WatchTourModal';
import { TourBookingModal } from './components/TourBookingModal';
import { VoiceAgentModal } from './components/VoiceAgentModal';
import { InspirationMenu } from './components/InspirationMenu';
import { ConciergeChatStream } from './components/ConciergeChatStream';
import { ExploreSection } from './components/sections/ExploreSection';
import { PricingSection } from './components/sections/PricingSection';
import { AboutSection } from './components/sections/AboutSection';
import { WeddingAgentEngine } from './services/agentEngine';
import { saveBooking, getBooking, getAllBookings } from './services/calendarService';
import { VenuePackage, PACKAGES, DayEstimate, VENUE_INFO } from './data/knowledgeBase';
import { ChatMessage, BookingRecord } from './types/agent';
import confetti from 'canvas-confetti';
import {
  Calendar,
  Sprout,
  Tag,
  Play,
  ArrowUp,
  Sparkles,
  Mic,
  Search,
  RotateCcw,
  Sun,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Compass,
} from 'lucide-react';

export default function App() {
  // 1. Opening Animation State
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    return !sessionStorage.getItem('hasSeenHollisHallIntro_v4');
  });
  const [isReplayingIntro, setIsReplayingIntro] = useState<boolean>(false);

  // 2. Navigation Tabs: 'plan' | 'explore' | 'pricing' | 'about'
  const [activeTab, setActiveTab] = useState<'plan' | 'explore' | 'pricing' | 'about'>('plan');

  // 3. Conversation & AI Concierge State
  const [conversationStarted, setConversationStarted] = useState<boolean>(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const agentEngineRef = useRef<WeddingAgentEngine>(new WeddingAgentEngine());
  const [lastAgentResponse, setLastAgentResponse] = useState<string>('');

  // 4. Modals & Overlays
  const [isWatchTourOpen, setIsWatchTourOpen] = useState<boolean>(false);
  const [isVoiceOpen, setIsVoiceOpen] = useState<boolean>(false);
  const [isInspirationOpen, setIsInspirationOpen] = useState<boolean>(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState<boolean>(false);
  const [selectedPackageForModal, setSelectedPackageForModal] = useState<VenuePackage>(PACKAGES[0]);

  // 5. Active Dynamic Right Canvas Space
  const [activeSpace, setActiveSpace] = useState<'conservatory' | 'lawn' | 'terrace' | 'suite'>('conservatory');

  // 6. Bottom Input State
  const [inputPrompt, setInputPrompt] = useState<string>('');

  const handleIntroComplete = () => {
    sessionStorage.setItem('hasSeenHollisHallIntro_v4', 'true');
    setShowIntro(false);
    setIsReplayingIntro(false);
  };

  const handleReplayIntro = () => {
    setIsReplayingIntro(true);
    setShowIntro(true);
  };

  // Initial welcome message generator
  const getWelcomeMessage = (): ChatMessage => ({
    id: `welcome-${Date.now()}`,
    role: 'agent',
    text: "Welcome to Hollis Hall Conservatory! I am Victoria, your private estate concierge. I can check live 2027 calendar availability, tailor an upfront investment estimate with add-ons, or reserve a 45-minute private walkthrough.\n\nWhere would you like to begin?",
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    sourceTag: "Hollis Hall Concierge Victoria",
    cardType: 'chips',
    cardData: [
      { id: 'we_have_date', label: 'We have a date in mind →', action: 'have_date' },
      { id: 'we_flexible', label: "We're flexible on dates →", action: 'flexible_dates' },
      { id: 'just_prices', label: 'Compare 2027 packages →', action: 'exploring_prices' },
      { id: 'rain_policy', label: 'What is the rain plan policy?' },
      { id: 'manage_booking', label: 'Look up booking HH-4821 →', action: 'lookup_booking' },
    ],
  });

  // Start the planning conversation
  const startPlanningConversation = (promptText?: string, chipPayload?: any) => {
    setConversationStarted(true);
    setActiveTab('plan');

    if (messages.length === 0) {
      const welcome = getWelcomeMessage();
      if (promptText) {
        setMessages([welcome]);
        handleSendMessage(promptText, chipPayload);
      } else {
        setMessages([welcome]);
      }
    } else if (promptText) {
      handleSendMessage(promptText, chipPayload);
    }
  };

  // Send message to agent
  const handleSendMessage = (text: string, chip?: any) => {
    if (!text.trim() && !chip) return;

    if (!conversationStarted) {
      setConversationStarted(true);
      if (messages.length === 0) {
        setMessages([getWelcomeMessage()]);
      }
    }

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: text || chip?.label || 'Inquiry',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputPrompt('');
    setIsTyping(true);

    // Contextually switch the active preview space based on user query
    const lower = text.toLowerCase();
    if (lower.includes('lawn') || lower.includes('garden') || lower.includes('willow') || lower.includes('outdoor')) {
      setActiveSpace('lawn');
    } else if (lower.includes('terrace') || lower.includes('cocktail') || lower.includes('sunset') || lower.includes('veranda')) {
      setActiveSpace('terrace');
    } else if (lower.includes('suite') || lower.includes('bridal') || lower.includes('groom') || lower.includes('morning')) {
      setActiveSpace('suite');
    } else if (lower.includes('conservatory') || lower.includes('glasshouse')) {
      setActiveSpace('conservatory');
    }

    setTimeout(() => {
      const responses = agentEngineRef.current.processInput(text, chip);
      setMessages((prev) => [...prev, ...responses]);
      setIsTyping(false);

      if (responses.length > 0) {
        setLastAgentResponse(responses[0].text);
      }
    }, 320);
  };

  // Handle Bottom Bar submission
  const handleBottomPromptSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputPrompt.trim()) return;
    const text = inputPrompt.trim();
    setInputPrompt('');
    handleSendMessage(text);
  };

  // Interactive Card Callbacks
  const handleSelectPackage = (pkg: VenuePackage) => {
    agentEngineRef.current.setState({ selectedPackage: pkg });
    handleSendMessage(`I would like to explore ${pkg.name}`, { packageId: pkg.id });
  };

  const handleProceedFromEstimate = (mode: 'wedding_date' | 'tour', guests: number) => {
    agentEngineRef.current.setState({ guestCount: guests });
    if (mode === 'tour') {
      handleSendMessage('Schedule an estate tour', { id: 'book_tour' });
    } else {
      handleSendMessage('Check 2027 dates on calendar', { id: 'check_dates' });
    }
  };

  const handleRequestProposal = (estimate: DayEstimate) => {
    const pkg = PACKAGES.find((p) => p.id === estimate.packageId) || PACKAGES[0];
    const detailsMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'agent',
      text: `Wonderful! I have drafted your proposal request for **${estimate.packageName}** (${estimate.guestCount} guests, estimated venue fee $${estimate.estimatedTotalVenue.toLocaleString()}). Please fill out your contact details below to finalize:`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      sourceTag: "Proposal Request · 1 Business Day Response",
      cardType: 'details_form',
      cardData: {
        guestCount: estimate.guestCount,
        packageName: estimate.packageName,
      },
    };
    setMessages((prev) => [...prev, detailsMsg]);
  };

  const handleSelectSlot = (date: string, time: string) => {
    agentEngineRef.current.setState({ tourDate: date, tourTime: time });
    const currentPkg = agentEngineRef.current.getState().selectedPackage || PACKAGES[0];
    const currentGuests = agentEngineRef.current.getState().guestCount || 120;

    const detailsMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'agent',
      text: `Splendid! I have temporarily held your 45-minute tour walkthrough for **${date} at ${time}**. Please complete your couple details below to lock in the reservation:`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      sourceTag: `Slot Held: ${date} at ${time}`,
      cardType: 'details_form',
      cardData: {
        tourDate: date,
        tourTime: time,
        guestCount: currentGuests,
        packageName: currentPkg.name,
      },
    };
    setMessages((prev) => [...prev, detailsMsg]);
  };

  const handleSelectWeddingDate = (date: string, season: string) => {
    agentEngineRef.current.setState({ selectedDate: date });
    handleSendMessage(`We are interested in ${date} (${season} season)`, { selectedDate: date });
  };

  const handleSubmitDetails = (details: {
    coupleName: string;
    partnerName?: string;
    email: string;
    phone: string;
    guestCount: number;
    ceremonyPreference: string;
    notes?: string;
  }) => {
    const state = agentEngineRef.current.getState();
    const refCode = `HH-${Math.floor(1000 + Math.random() * 9000)}`;

    const newBooking: BookingRecord = {
      reference: refCode,
      type: 'tour',
      coupleName: details.coupleName,
      partnerName: details.partnerName,
      email: details.email,
      phone: details.phone,
      guestCount: details.guestCount,
      packageId: state.selectedPackage?.id || PACKAGES[0].id,
      packageName: state.selectedPackage?.name || PACKAGES[0].name,
      tourDate: state.tourDate || '2027-09-18',
      tourTime: state.tourTime || '10:00 AM',
      notes: details.notes,
      createdAt: new Date().toISOString(),
    };

    saveBooking(newBooking);

    // Celebratory confetti trigger
    try {
      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#8A6F3B', '#D4B26F', '#1C3024', '#F8F5EC'],
      });
    } catch (e) {}

    const confirmationMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'agent',
      text: `Congratulations **${details.coupleName}**! Your private tour of Hollis Hall Conservatory is officially confirmed for **${newBooking.tourDate} at ${newBooking.tourTime}** (Ref: **${refCode}**). We have reserved a complimentary glass of sparkling wine for your arrival.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      sourceTag: `Reservation Guaranteed · Ref: ${refCode}`,
      cardType: 'confirmation_card',
      cardData: newBooking,
    };

    setMessages((prev) => [...prev, confirmationMsg]);
    setLastAgentResponse(`Congratulations ${details.coupleName}! Your private tour is confirmed for ${newBooking.tourDate} at ${newBooking.tourTime}.`);
  };

  const handleRescheduleBooking = (booking: BookingRecord) => {
    const calendarMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'agent',
      text: `To reschedule your reservation **${booking.reference}**, please select a new date and open tour slot on the calendar:`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      sourceTag: `Rescheduling Reference ${booking.reference}`,
      cardType: 'calendar_picker',
      cardData: { mode: 'tour', month: 8, year: 2027 },
    };
    setMessages((prev) => [...prev, calendarMsg]);
  };

  const handleCancelledBooking = (ref: string) => {
    const cancelMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'agent',
      text: `Reservation **${ref}** has been successfully cancelled and the tour slot has been released back to availability. Please let me know whenever you'd like to plan another visit!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      cardType: 'chips',
      cardData: [
        { id: 'new_tour', label: 'Schedule a new tour →', action: 'open_tour' },
        { id: 'compare_prices', label: 'Compare 2027 packages →', action: 'exploring_prices' },
      ],
    };
    setMessages((prev) => [...prev, cancelMsg]);
  };

  const handleResetChat = () => {
    agentEngineRef.current = new WeddingAgentEngine();
    setMessages([getWelcomeMessage()]);
  };

  const handleSpeakMessage = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const cleanText = text.replace(/[*_#`]/g, '').replace(/https?:\/\/\S+/g, '');
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.rate = 0.96;
      const voices = window.speechSynthesis.getVoices();
      const englishVoice = voices.find(
        (v) => v.lang.startsWith('en') && (v.name.includes('Samantha') || v.name.includes('Victoria') || v.name.includes('Natural'))
      ) || voices.find((v) => v.lang.startsWith('en'));
      if (englishVoice) utterance.voice = englishVoice;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Space Photo lookup
  const spacePhotoMap = {
    conservatory: {
      title: 'The 1890 Glass Conservatory',
      caption: 'Vaulted glasshouse with 24-ft ceilings, tropical flora & heated limestone',
      img: '/conservatory.jpg',
      capacity: 'Up to 225 seated guests',
    },
    lawn: {
      title: 'The Weeping Willow Lawn',
      caption: 'English perennial ceremony gardens with reflecting pond & arbor',
      img: '/space-lawn.jpg',
      capacity: 'Up to 225 ceremony guests',
    },
    terrace: {
      title: 'Stone Veranda & Sunset Terraces',
      caption: 'Hand-laid Hudson Valley bluestone, bistro lights & copper firepits',
      img: '/space-terrace.jpg',
      capacity: 'Up to 200 cocktail guests',
    },
    suite: {
      title: 'Bridal Cottage & Groom’s Quarters',
      caption: 'Two private morning prep suites with lighted vanity salons & garden patio',
      img: '/space-suite.jpg',
      capacity: 'Private bridal & wedding party suites',
    },
  };

  const currentSpace = spacePhotoMap[activeSpace];

  return (
    <div className="min-h-screen bg-[#F6F2E7] text-[#1B291E] flex flex-col justify-between selection:bg-forest-100 selection:text-forest-900 font-sans relative overflow-x-hidden">
      {/* 1. Ambient Dappled Sunlight & Leaf Shadows */}
      <FoliageShadows />

      {/* 2. Opening Wedding Rings Animation */}
      {showIntro && (
        <WeddingIntroOverlay
          onComplete={handleIntroComplete}
          isReplay={isReplayingIntro}
        />
      )}

      {/* 3. Top Navigation Bar (Compact Height 68px) */}
      <header className="relative z-20 w-full h-[68px] flex items-center border-b border-[#DDD6C7]/50 bg-[#F6F2E7]/80 backdrop-blur-md">
        <div
          className="mx-auto flex items-center justify-between w-full"
          style={{ width: 'min(1240px, calc(100% - 64px))' }}
        >
          {/* Brand Logo & Name */}
          <div
            onClick={() => {
              setActiveTab('plan');
              setConversationStarted(false);
            }}
            className="flex items-center gap-2.5 cursor-pointer group select-none"
          >
            <svg className="w-5 h-6 text-[#1B291E]" viewBox="0 0 24 30" fill="none">
              <path
                d="M 2 28 V 10 C 2 4.5, 6.5 1, 12 1 C 17.5 1, 22 4.5, 22 10 V 28 Z"
                stroke="currentColor"
                strokeWidth="2"
                fill="currentColor"
                fillOpacity="0.1"
              />
              <path
                d="M 5 26 V 11 C 5 6.5, 8 3.5, 12 3.5 C 16 3.5, 19 6.5, 19 11 V 26 Z"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <line x1="12" y1="3.5" x2="12" y2="26" stroke="currentColor" strokeWidth="1.2" />
              <line x1="5" y1="14" x2="19" y2="14" stroke="currentColor" strokeWidth="1.2" />
            </svg>
            <span className="font-serif text-[22px] font-normal tracking-tight text-[#1B291E]">
              Hollis Hall
            </span>
          </div>

          {/* Capsule Navigation Pill */}
          <nav className="flex items-center bg-[#EDE7DA]/90 backdrop-blur-sm border border-[#DDD6C7] rounded-full p-1 shadow-2xs gap-1">
            <button
              onClick={() => setActiveTab('plan')}
              className={`px-4 py-1.5 rounded-full text-[13.5px] font-medium transition cursor-pointer ${
                activeTab === 'plan'
                  ? 'bg-[#1C3024] text-white shadow-xs'
                  : 'text-[#4A554D] hover:text-[#1C3024]'
              }`}
            >
              Plan
            </button>
            <button
              onClick={() => setActiveTab('explore')}
              className={`px-4 py-1.5 rounded-full text-[13.5px] font-medium transition cursor-pointer ${
                activeTab === 'explore'
                  ? 'bg-[#1C3024] text-white shadow-xs'
                  : 'text-[#4A554D] hover:text-[#1C3024]'
              }`}
            >
              Explore
            </button>
            <button
              onClick={() => setActiveTab('pricing')}
              className={`px-4 py-1.5 rounded-full text-[13.5px] font-medium transition cursor-pointer ${
                activeTab === 'pricing'
                  ? 'bg-[#1C3024] text-white shadow-xs'
                  : 'text-[#4A554D] hover:text-[#1C3024]'
              }`}
            >
              Pricing
            </button>
            <button
              onClick={() => setActiveTab('about')}
              className={`px-4 py-1.5 rounded-full text-[13.5px] font-medium transition cursor-pointer ${
                activeTab === 'about'
                  ? 'bg-[#1C3024] text-white shadow-xs'
                  : 'text-[#4A554D] hover:text-[#1C3024]'
              }`}
            >
              About
            </button>
          </nav>

          {/* Right Action Icons: Voice Mode & Booking Lookup */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setIsVoiceOpen(true)}
              className="h-8 px-3 rounded-full bg-[#1C3024] hover:bg-[#14241B] text-white text-xs font-medium flex items-center gap-1.5 transition shadow-2xs cursor-pointer"
              title="Voice Concierge"
            >
              <Mic className="w-3.5 h-3.5 text-amber-200" />
              <span className="hidden md:inline">Voice Mode</span>
            </button>

            <button
              onClick={() => startPlanningConversation('Look up my booking HH-4821', { action: 'lookup_booking' })}
              className="h-8 px-2.5 rounded-full bg-[#EDE7DA] hover:bg-[#DDD6C7] text-[#1C3024] text-xs font-medium flex items-center gap-1 transition cursor-pointer"
              title="Lookup reservation HH-4821"
            >
              <Search className="w-3 h-3 text-[#1C3024]" />
              <span className="hidden sm:inline font-mono">HH-4821</span>
            </button>
          </div>
        </div>
      </header>

      {/* 4. Main Section Container */}
      <main className="relative z-10 flex-1 flex flex-col justify-center w-full pt-4 lg:pt-6 pb-[95px]">
        <div
          className="mx-auto w-full px-4 sm:px-6 lg:px-0"
          style={{ width: 'min(1240px, calc(100% - 64px))' }}
        >
          {/* TAB 1: PLAN */}
          {activeTab === 'plan' && (
            <>
              {/* STATE A: Editorial Landing Scene (conversationStarted === false) */}
              {!conversationStarted ? (
                <div className="w-full grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] items-center lg:gap-x-12 gap-y-8 animate-fadeIn">
                  {/* Left Column: Heading, Description, CTAs, Highlights, Starter Chips */}
                  <div className="flex flex-col text-left min-w-0 w-full">
                    {/* Eyebrow */}
                    <div className="flex items-center gap-2 text-[#738075]">
                      <div className="w-5 h-px bg-[#738075]" />
                      <span className="text-[11px] uppercase tracking-[0.22em] font-medium">
                        PLAN · EXPLORE · CELEBRATE
                      </span>
                    </div>

                    {/* Headline */}
                    <h1 className="mt-3.5 font-serif text-[#1B291E] font-normal leading-[1.08] tracking-[-1.5px] text-[38px] sm:text-[46px] lg:text-[52px] xl:text-[56px] w-full max-w-[620px]">
                      <span className="sm:whitespace-nowrap">A historic setting for</span>
                      <br className="hidden sm:inline" />{' '}
                      <span className="sm:whitespace-nowrap">your celebration</span>
                    </h1>

                    {/* Description */}
                    <p className="mt-4 text-[14.5px] sm:text-[15px] lg:text-[15.5px] text-[#556358] font-normal leading-[1.62] max-w-[520px]">
                      Welcome to Hollis Hall! I am Victoria, your dedicated AI concierge. I can help you explore date, guest-count and budget fit, compare 2027 package estimates with add-ons, or reserve a 45-minute private estate walkthrough.
                    </p>

                    {/* CTAs */}
                    <div className="flex flex-wrap items-center gap-3.5 mt-6">
                      {/* Primary Button */}
                      <button
                        onClick={() => startPlanningConversation()}
                        className="h-[46px] px-[22px] rounded-full bg-[#1C3024] hover:bg-[#14241B] text-white text-[14.5px] font-medium flex items-center gap-2 shadow-sm transition active:scale-98 cursor-pointer"
                      >
                        <span className="text-amber-200 text-xs">✦</span>
                        <span>Start Planning</span>
                        <span className="font-sans text-sm">→</span>
                      </button>

                      {/* Voice Concierge Button */}
                      <button
                        onClick={() => setIsVoiceOpen(true)}
                        className="h-[46px] px-[20px] rounded-full bg-emerald-800 hover:bg-emerald-900 text-white text-[14.5px] font-medium flex items-center gap-2 shadow-2xs transition active:scale-98 cursor-pointer"
                      >
                        <Mic className="w-4 h-4 text-amber-200 animate-pulse" />
                        <span>Speak with Victoria</span>
                      </button>

                      {/* Video Tour Button */}
                      <button
                        onClick={() => setIsWatchTourOpen(true)}
                        className="h-[46px] px-[20px] rounded-full bg-white/85 hover:bg-white text-[#1C3024] border border-[#DDD6C7] text-[14.5px] font-medium flex items-center gap-2 shadow-2xs transition active:scale-98 cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 fill-[#1C3024] text-[#1C3024]" />
                        <span>Watch Tour</span>
                      </button>
                    </div>

                    {/* Highlights Strip */}
                    <div className="mt-7 flex flex-wrap items-center gap-y-2.5 gap-x-5 text-[13.5px] text-[#3D4B40] font-normal">
                      <div className="flex items-center gap-2">
                        <div className="w-[34px] h-[34px] rounded-full bg-[#EDE7DA] border border-[#DDD6C7] flex items-center justify-center text-[#1C3024] shrink-0">
                          <Calendar className="w-3.5 h-3.5 stroke-[2]" />
                        </div>
                        <span>Up to 225 guests</span>
                      </div>

                      <div className="h-4 w-px bg-[#DDD6C7] hidden sm:block" />

                      <div className="flex items-center gap-2">
                        <div className="w-[34px] h-[34px] rounded-full bg-[#EDE7DA] border border-[#DDD6C7] flex items-center justify-center text-[#1C3024] shrink-0">
                          <Sprout className="w-3.5 h-3.5 stroke-[2]" />
                        </div>
                        <span>Indoor & garden ceremonies</span>
                      </div>

                      <div className="h-4 w-px bg-[#DDD6C7] hidden sm:block" />

                      <div className="flex items-center gap-2">
                        <div className="w-[34px] h-[34px] rounded-full bg-[#EDE7DA] border border-[#DDD6C7] flex items-center justify-center text-[#1C3024] shrink-0">
                          <Tag className="w-3.5 h-3.5 stroke-[2]" />
                        </div>
                        <span>Transparent pricing</span>
                      </div>
                    </div>

                    {/* Quick In-Place Starter Chips */}
                    <div className="mt-6 pt-5 border-t border-[#DDD6C7]/70">
                      <span className="text-[11px] uppercase tracking-wider text-[#738075] font-semibold block mb-2.5">
                        Ask Victoria directly:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => startPlanningConversation('We have a date in mind', { action: 'have_date' })}
                          className="px-3.5 py-1.5 rounded-full bg-white/90 hover:bg-[#1C3024] hover:text-white text-[#1C3024] text-xs font-medium border border-[#DDD6C7] transition cursor-pointer shadow-2xs"
                        >
                          We have a date in mind →
                        </button>
                        <button
                          onClick={() => startPlanningConversation("We're flexible on dates", { action: 'flexible_dates' })}
                          className="px-3.5 py-1.5 rounded-full bg-white/90 hover:bg-[#1C3024] hover:text-white text-[#1C3024] text-xs font-medium border border-[#DDD6C7] transition cursor-pointer shadow-2xs"
                        >
                          We're flexible on dates →
                        </button>
                        <button
                          onClick={() => startPlanningConversation('Compare 2027 packages & pricing', { action: 'exploring_prices' })}
                          className="px-3.5 py-1.5 rounded-full bg-white/90 hover:bg-[#1C3024] hover:text-white text-[#1C3024] text-xs font-medium border border-[#DDD6C7] transition cursor-pointer shadow-2xs"
                        >
                          Compare 2027 packages →
                        </button>
                        <button
                          onClick={() => startPlanningConversation('What is the rain plan policy?')}
                          className="px-3.5 py-1.5 rounded-full bg-white/90 hover:bg-[#1C3024] hover:text-white text-[#1C3024] text-xs font-medium border border-[#DDD6C7] transition cursor-pointer shadow-2xs"
                        >
                          45-Min Rain Guarantee?
                        </button>
                        <button
                          onClick={() => startPlanningConversation('Look up booking HH-4821', { action: 'lookup_booking' })}
                          className="px-3.5 py-1.5 rounded-full bg-[#EDE7DA] hover:bg-[#1C3024] hover:text-white text-[#1C3024] text-xs font-medium border border-[#DDD6C7] transition cursor-pointer shadow-2xs"
                        >
                          Look up booking HH-4821 🔍
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Arched Venue Photography */}
                  <div className="flex flex-col items-center lg:items-end justify-center relative w-full self-center min-w-0">
                    <div
                      className="hidden lg:block absolute -top-6 -right-3 w-[450px] h-[430px] rounded-t-full border border-[#DDD6C7]/80 pointer-events-none"
                      style={{ clipPath: 'polygon(0 0, 100% 0, 100% 78%, 0 78%)' }}
                    />
                    <div className="relative w-full max-w-[460px] aspect-[1.2/1] rounded-tl-[100px] rounded-tr-[24px] rounded-br-[24px] rounded-bl-[24px] overflow-hidden shadow-lg border border-[#DDD6C7]/60 group bg-[#EAE4D5]">
                      <img
                        src="/conservatory.jpg"
                        alt="Hollis Hall Conservatory"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                      />
                      <div className="absolute bottom-3 right-3 bg-[#FAF7F0]/95 backdrop-blur-md border border-[#DDD6C7] rounded-full px-3 py-1 flex items-center gap-1.5 shadow-xs">
                        <span className="text-amber-700 text-[11px]">✦</span>
                        <span className="text-[11.5px] text-[#4A554D] font-normal tracking-tight">
                          The 1890 Glass Conservatory · Up to 225 guests
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                /* STATE B: Active Fluid Concierge Workspace (conversationStarted === true) */
                <div className="w-full grid grid-cols-1 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] items-start lg:gap-x-8 gap-y-6 animate-fadeIn h-[calc(100vh-210px)] min-h-[580px]">
                  {/* Left Column: Interactive Chat & Embedded Cards */}
                  <div className="bg-white/80 backdrop-blur-md border border-[#DDD6C7] rounded-3xl p-4 sm:p-6 shadow-sm flex flex-col h-full overflow-hidden">
                    <ConciergeChatStream
                      messages={messages}
                      isTyping={isTyping}
                      onSendMessage={(text, chip) => handleSendMessage(text, chip)}
                      onSelectPackage={handleSelectPackage}
                      onProceedFromEstimate={handleProceedFromEstimate}
                      onRequestProposal={handleRequestProposal}
                      onSelectSlot={handleSelectSlot}
                      onSelectWeddingDate={handleSelectWeddingDate}
                      onSubmitDetails={handleSubmitDetails}
                      onRescheduleBooking={handleRescheduleBooking}
                      onCancelledBooking={handleCancelledBooking}
                      onResetChat={handleResetChat}
                      onOpenVoice={() => setIsVoiceOpen(true)}
                      onSpeakMessage={handleSpeakMessage}
                    />
                  </div>

                  {/* Right Column: Dynamic Visual Canvas & Venue Context */}
                  <div className="hidden lg:flex flex-col gap-4 h-full overflow-y-auto pr-1">
                    {/* Visual Space Card */}
                    <div className="bg-white border border-[#DDD6C7] rounded-3xl p-4 shadow-sm relative overflow-hidden flex flex-col">
                      {/* Space Selector Pills */}
                      <div className="flex items-center justify-between pb-3 border-b border-[#DDD6C7]/70 gap-1">
                        <button
                          onClick={() => setActiveSpace('conservatory')}
                          className={`px-3 py-1 rounded-full text-xs font-medium transition cursor-pointer ${
                            activeSpace === 'conservatory'
                              ? 'bg-[#1C3024] text-white shadow-xs'
                              : 'text-[#4A554D] hover:bg-cream-100'
                          }`}
                        >
                          Glasshouse
                        </button>
                        <button
                          onClick={() => setActiveSpace('lawn')}
                          className={`px-3 py-1 rounded-full text-xs font-medium transition cursor-pointer ${
                            activeSpace === 'lawn'
                              ? 'bg-[#1C3024] text-white shadow-xs'
                              : 'text-[#4A554D] hover:bg-cream-100'
                          }`}
                        >
                          Lawn
                        </button>
                        <button
                          onClick={() => setActiveSpace('terrace')}
                          className={`px-3 py-1 rounded-full text-xs font-medium transition cursor-pointer ${
                            activeSpace === 'terrace'
                              ? 'bg-[#1C3024] text-white shadow-xs'
                              : 'text-[#4A554D] hover:bg-cream-100'
                          }`}
                        >
                          Terrace
                        </button>
                        <button
                          onClick={() => setActiveSpace('suite')}
                          className={`px-3 py-1 rounded-full text-xs font-medium transition cursor-pointer ${
                            activeSpace === 'suite'
                              ? 'bg-[#1C3024] text-white shadow-xs'
                              : 'text-[#4A554D] hover:bg-cream-100'
                          }`}
                        >
                          Suite
                        </button>
                      </div>

                      {/* Photo Container */}
                      <div className="relative w-full aspect-[1.3/1] rounded-2xl overflow-hidden shadow-xs mt-3 border border-hairline/60 bg-[#EAE4D5] group">
                        <img
                          src={currentSpace.img}
                          alt={currentSpace.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-104"
                        />
                        <div className="absolute top-2.5 left-2.5 bg-black/60 backdrop-blur-md rounded-full px-2.5 py-0.5 text-white text-[11px] font-medium flex items-center gap-1.5">
                          <span className="text-amber-300">✦</span>
                          <span>{currentSpace.capacity}</span>
                        </div>
                      </div>

                      {/* Caption & Description */}
                      <div className="mt-3 text-left">
                        <h4 className="font-serif text-lg font-bold text-[#1B291E]">
                          {currentSpace.title}
                        </h4>
                        <p className="text-xs text-[#556358] mt-0.5 leading-relaxed">
                          {currentSpace.caption}
                        </p>
                      </div>
                    </div>

                    {/* Trust Policies & Reassurance Strip */}
                    <div className="bg-white/90 border border-[#DDD6C7] rounded-3xl p-4 shadow-sm text-left space-y-2.5 text-xs">
                      <span className="text-[10px] uppercase tracking-wider text-[#8A6F3B] font-semibold block">
                        Estate Commitments
                      </span>

                      <div className="flex items-start gap-2">
                        <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-semibold text-forest-900 block">
                            45-Minute Rain Guarantee
                          </span>
                          <span className="text-[11px] text-[#556358]">
                            Guaranteed transition into the climate-controlled glasshouse.
                          </span>
                        </div>
                      </div>

                      <div className="flex items-start gap-2 pt-2 border-t border-hairline/60">
                        <Tag className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-semibold text-forest-900 block">
                            BYOB Alcohol · $0 Corkage Fee
                          </span>
                          <span className="text-[11px] text-[#556358]">
                            Bring your own beer, wine, and spirits poured by certified staff.
                          </span>
                        </div>
                      </div>

                      <div className="flex items-start gap-2 pt-2 border-t border-hairline/60">
                        <Clock className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-semibold text-forest-900 block">
                            12:00 AM Midnight Conservatory Curfew
                          </span>
                          <span className="text-[11px] text-[#556358]">
                            Outdoor music until 11:00 PM; indoor dancing until midnight.
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={() => setIsWatchTourOpen(true)}
                        className="w-full mt-2 py-2 px-3 rounded-full bg-cream-100 hover:bg-[#1C3024] hover:text-white text-[#1C3024] font-medium transition flex items-center justify-center gap-1.5 text-xs border border-hairline cursor-pointer"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        <span>Watch Video Walkthrough</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}

          {/* TAB 2: EXPLORE */}
          {activeTab === 'explore' && (
            <ExploreSection
              onStartPlanning={() => startPlanningConversation()}
              onWatchTour={() => setIsWatchTourOpen(true)}
            />
          )}

          {/* TAB 3: PRICING */}
          {activeTab === 'pricing' && (
            <PricingSection
              onStartPlanning={(pkg) => {
                if (pkg) {
                  agentEngineRef.current.setState({ selectedPackage: pkg });
                  startPlanningConversation(`Tell me more about ${pkg.name}`, { packageId: pkg.id });
                } else {
                  startPlanningConversation('Compare 2027 packages & pricing', { action: 'exploring_prices' });
                }
              }}
            />
          )}

          {/* TAB 4: ABOUT */}
          {activeTab === 'about' && (
            <AboutSection
              onStartPlanning={() => startPlanningConversation()}
            />
          )}
        </div>
      </main>

      {/* 5. Bottom AI Chat & Voice Bar (Always Centered & Anchored) */}
      <footer className="fixed bottom-[18px] left-1/2 -translate-x-1/2 z-40 w-[min(680px,calc(100%-36px))] pointer-events-none flex flex-col items-center">
        <form
          onSubmit={handleBottomPromptSubmit}
          className="h-[54px] w-full flex items-center bg-white/95 backdrop-blur-md border border-[#DDD6C7] rounded-full px-3.5 shadow-xl hover:border-[#1C3024]/50 focus-within:border-[#1C3024] focus-within:ring-2 focus-within:ring-[#1C3024]/10 transition pointer-events-auto"
        >
          {/* Inspiration Sparkles Trigger */}
          <button
            type="button"
            onClick={() => setIsInspirationOpen(true)}
            className="text-[#1C3024] hover:opacity-75 transition pr-2 cursor-pointer flex items-center justify-center shrink-0"
            title="Explore Inspiration Menu"
          >
            <Sparkles className="w-4 h-4 text-[#8A6F3B]" />
          </button>

          {/* Input Field */}
          <input
            type="text"
            value={inputPrompt}
            onChange={(e) => setInputPrompt(e.target.value)}
            placeholder="Tell Victoria what you're dreaming of, ask about dates, rain policy..."
            className="flex-1 bg-transparent border-none text-[14.5px] placeholder:text-[14px] text-[#1B291E] placeholder:text-[#8E9B91] focus:outline-none px-2"
          />

          {/* Voice Mode Mic Button */}
          <button
            type="button"
            onClick={() => setIsVoiceOpen(true)}
            className="w-[36px] h-[36px] rounded-full flex items-center justify-center bg-cream-100 hover:bg-cream-200 text-[#1C3024] transition cursor-pointer border border-[#DDD6C7] mr-1.5 shrink-0"
            title="Speak with Victoria"
          >
            <Mic className="w-4 h-4 text-[#1C3024]" />
          </button>

          {/* Send Arrow Button */}
          <button
            type="submit"
            disabled={!inputPrompt.trim()}
            className="w-[36px] h-[36px] rounded-full flex items-center justify-center bg-[#1C3024] hover:bg-[#14241B] text-white transition disabled:opacity-35 disabled:hover:bg-[#1C3024] cursor-pointer shadow-2xs shrink-0"
            title="Submit inquiry"
          >
            <ArrowUp className="w-4 h-4 stroke-[2.5]" />
          </button>
        </form>
      </footer>

      {/* 6. Modals & Overlays */}
      <VoiceAgentModal
        isOpen={isVoiceOpen}
        onClose={() => setIsVoiceOpen(false)}
        onSpeechTranscribed={(transcript) => handleSendMessage(transcript)}
        lastAgentResponse={lastAgentResponse}
      />

      <InspirationMenu
        isOpen={isInspirationOpen}
        onClose={() => setIsInspirationOpen(false)}
        onSelectPrompt={(prompt, actionPayload) => handleSendMessage(prompt, actionPayload)}
      />

      <WatchTourModal
        isOpen={isWatchTourOpen}
        onClose={() => setIsWatchTourOpen(false)}
        onStartPlanning={() => {
          setIsWatchTourOpen(false);
          startPlanningConversation();
        }}
      />

      <TourBookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        initialPackage={selectedPackageForModal}
      />
    </div>
  );
}
