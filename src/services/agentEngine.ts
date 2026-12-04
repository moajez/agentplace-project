import {
  FAQ_LIST,
  PACKAGES,
  calculateEstimate,
  DayEstimate,
  VenuePackage,
  VENUE_INFO,
  getAvailabilityForMonth,
} from '../data/knowledgeBase';
import {
  getBooking,
  saveBooking,
  rescheduleBooking,
  cancelBooking,
} from './calendarService';
import { AgentConversationState, ChatMessage, BookingRecord } from '../types/agent';

export class WeddingAgentEngine {
  private state: AgentConversationState;

  constructor() {
    this.state = {
      step: 'initial',
      guestCount: 120,
      targetMonth: 8, // September
    };
  }

  public getState(): AgentConversationState {
    return { ...this.state };
  }

  public setState(updates: Partial<AgentConversationState>) {
    this.state = { ...this.state, ...updates };
  }

  /**
   * Process incoming user input (text or chip action)
   */
  public processInput(userInput: string, chipPayload?: any): ChatMessage[] {
    const textLower = userInput.toLowerCase().trim();
    const responses: ChatMessage[] = [];

    const nextId = () => `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const nowTime = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // 1. Direct Booking Reference Lookup (e.g. HH-4821 or "lookup booking")
    const refMatch = userInput.match(/HH-?\d{4}/i);
    if (refMatch || chipPayload?.action === 'lookup_booking' || textLower.includes('my booking') || textLower.includes('reschedule')) {
      const refCode = refMatch ? refMatch[0].toUpperCase().replace(/^HH/, 'HH-').replace('--', '-') : 'HH-4821';
      const booking = getBooking(refCode);

      if (booking) {
        responses.push({
          id: nextId(),
          role: 'agent',
          text: `I located your reservation records for **${refCode}** (${booking.coupleName}). Here are your current walkthrough tour details:`,
          timestamp: nowTime(),
          sourceTag: `Reservation Verified · Ref: ${booking.reference}`,
          cardType: 'booking_lookup_card',
          cardData: booking,
        });
        return responses;
      } else if (textLower.includes('lookup') || textLower.includes('find booking')) {
        responses.push({
          id: nextId(),
          role: 'agent',
          text: `I'd be glad to look up your reservation! Please enter your 6-character booking reference code (for example, **HH-4821**), or tap below to check sample reservation records.`,
          timestamp: nowTime(),
          cardType: 'chips',
          cardData: [
            { id: 'sample_ref', label: 'Look up sample booking HH-4821 →', action: 'lookup_booking' },
            { id: 'book_new_tour', label: 'Schedule a new tour →', action: 'open_tour' },
          ],
        });
        return responses;
      }
    }

    // 2. Add-on & Extras Calculator Intent
    if (textLower.includes('add-on') || textLower.includes('addon') || textLower.includes('extras') || textLower.includes('late night') || textLower.includes('brunch') || chipPayload?.action === 'explore_addons') {
      responses.push({
        id: nextId(),
        role: 'agent',
        text: `Hollis Hall offers curated estate enhancements to customize your celebration. Here is our interactive add-on & payment milestone breakdown:`,
        timestamp: nowTime(),
        sourceTag: "Hollis Hall Curated Estate Enhancements (2027)",
        cardType: 'addon_calculator',
        cardData: {
          packageId: this.state.selectedPackage?.id || 'glasshouse_evening',
          guestCount: this.state.guestCount,
        },
      });
      return responses;
    }

    // 3. Specific Date Checks (e.g. "Is September 18 open?", "Check October 2027")
    const dateSpecificMatch = textLower.match(/(january|february|march|april|may|june|july|august|september|october|november|december)\s+(\d{1,2})/);
    if (dateSpecificMatch) {
      const monthNames = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
      const mIdx = monthNames.indexOf(dateSpecificMatch[1]);
      const dayNum = parseInt(dateSpecificMatch[2], 10);
      const year = 2027;
      const monthDays = getAvailabilityForMonth(year, mIdx);
      const targetStr = `${year}-${String(mIdx + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
      const found = monthDays.find((d) => d.date === targetStr);

      if (found) {
        this.state.targetMonth = mIdx;
        if (found.status === 'booked') {
          const openAlts = monthDays.filter((d) => (d.dayOfWeek === 6 || d.dayOfWeek === 5) && d.status === 'open').slice(0, 2);
          responses.push({
            id: nextId(),
            role: 'agent',
            text: `**${dateSpecificMatch[1].toUpperCase()} ${dayNum}, 2027** is currently reserved for a private celebration. However, we have prime weekend availability on **${openAlts.map(a => a.date).join(' and ')}**! Would you like to view the calendar?`,
            timestamp: nowTime(),
            sourceTag: "Live 2027 Availability Feed",
            cardType: 'calendar_picker',
            cardData: { mode: 'wedding_date', month: mIdx, year: 2027 },
          });
          return responses;
        } else {
          responses.push({
            id: nextId(),
            role: 'agent',
            text: `Good news! **${dateSpecificMatch[1].toUpperCase()} ${dayNum}, 2027** is currently **${found.status.toUpperCase()}** for wedding reservations! Would you like to reserve a 45-minute estate tour walkthrough to view the grounds?`,
            timestamp: nowTime(),
            sourceTag: `Status: ${found.status.toUpperCase()} · Peak Season`,
            cardType: 'calendar_picker',
            cardData: { mode: 'tour', month: mIdx, year: 2027 },
          });
          return responses;
        }
      }
    }

    // 4. Check for grounded FAQ questions
    const faqMatch = FAQ_LIST.find((faq) =>
      faq.keywords.some((kw) => textLower.includes(kw))
    );

    if (faqMatch && !chipPayload) {
      responses.push({
        id: nextId(),
        role: 'agent',
        text: faqMatch.answer,
        timestamp: nowTime(),
        sourceTag: faqMatch.source,
      });

      responses.push({
        id: nextId(),
        role: 'agent',
        text: "Would you like to explore 2027 package estimates, view open dates on the calendar, or book an estate walkthrough?",
        timestamp: nowTime(),
        cardType: 'chips',
        cardData: [
          { id: 'explore_prices', label: 'View 2027 packages & pricing →' },
          { id: 'check_dates', label: 'Check 2027 dates on calendar →' },
          { id: 'book_tour', label: 'Schedule an estate tour →' },
          { id: 'explore_addons', label: 'Explore add-ons & payment terms →' },
        ],
      });
      return responses;
    }

    // 5. Chip / intent handling
    if (chipPayload?.action === 'have_date' || textLower.includes('have a date')) {
      this.state.step = 'date_discovery';
      responses.push({
        id: nextId(),
        role: 'agent',
        text: "Wonderful! We'd love to see if your dream date is open. Which season or specific month in 2026/2027 are you envisioning?",
        timestamp: nowTime(),
        cardType: 'chips',
        cardData: [
          { id: 'season_spring', label: 'Spring 2027 (Apr – Jun) 🌸' },
          { id: 'season_summer', label: 'Summer 2027 (Jul – Aug) ☀️' },
          { id: 'season_fall', label: 'Fall 2027 (Sep – Oct) 🍁' },
          { id: 'season_winter', label: 'Cozy Winter (Nov – Mar) ❄️' },
        ],
      });
      return responses;
    }

    if (chipPayload?.action === 'flexible_dates' || textLower.includes('flexible')) {
      this.state.step = 'guests_discovery';
      responses.push({
        id: nextId(),
        role: 'agent',
        text: "Flexibility is wonderful—it gives you the pick of our prime Saturday evenings and shoulder season perks. To recommend the ideal package, approximately how many guests do you plan to celebrate with?",
        timestamp: nowTime(),
        cardType: 'chips',
        cardData: [
          { id: 'guests_50', label: 'Under 60 guests (Intimate)' },
          { id: 'guests_100', label: '80 – 120 guests (Classic)' },
          { id: 'guests_175', label: '130 – 180 guests (Grand)' },
          { id: 'guests_225', label: '200 – 225 guests (Full capacity)' },
        ],
      });
      return responses;
    }

    if (chipPayload?.action === 'exploring_prices' || textLower.includes('exploring prices') || textLower.includes('compare package') || (textLower.includes('price') && !textLower.includes('guest'))) {
      this.state.step = 'package_recommended';
      responses.push({
        id: nextId(),
        role: 'agent',
        text: "Here are Hollis Hall's three curated 2027 celebration collections. Every package includes transparent, upfront pricing with zero hidden venue coordination fees.",
        timestamp: nowTime(),
        sourceTag: "Source: Hollis Hall 2027 Investment Guide",
        cardType: 'package_picker',
        cardData: PACKAGES,
      });
      return responses;
    }

    // 6. Handle Season selection
    if (textLower.includes('spring') || chipPayload?.id === 'season_spring') {
      this.state.targetMonth = 4; // May
      return this.askGuestsFlow(nextId, nowTime, "Spring is magical at Hollis Hall—the gardens burst into full bloom and dogwoods frame the weeping willow lawn. About how many guests are you expecting?");
    }
    if (textLower.includes('summer') || chipPayload?.id === 'season_summer') {
      this.state.targetMonth = 6; // July
      return this.askGuestsFlow(nextId, nowTime, "Summer evenings in the Hudson Valley offer golden sunsets on the stone terrace and lush garden greenery. About how many guests are you expecting?");
    }
    if (textLower.includes('fall') || chipPayload?.id === 'season_fall' || textLower.includes('autumn') || textLower.includes('september') || textLower.includes('october')) {
      this.state.targetMonth = 8; // September/October
      return this.askGuestsFlow(nextId, nowTime, "Fall foliage is our most coveted season! The surrounding hills turn vibrant scarlet and gold. About how many guests are you expecting?");
    }
    if (textLower.includes('winter') || chipPayload?.id === 'season_winter' || textLower.includes('december') || textLower.includes('january')) {
      this.state.targetMonth = 0; // January
      return this.askGuestsFlow(nextId, nowTime, "Winter in the 1890 Glass Conservatory is like stepping into a heated Victorian wonderland with flickering candlelight. About how many guests are you expecting?");
    }

    // 7. Handle Guest Count discovery / Natural numbers
    const guestMatch = textLower.match(/(\d+)\s*(guests|people|person|pax)?/);
    if (guestMatch || chipPayload?.id?.startsWith('guests_')) {
      let count = 120;
      if (chipPayload?.id === 'guests_50') count = 50;
      else if (chipPayload?.id === 'guests_100') count = 100;
      else if (chipPayload?.id === 'guests_175') count = 165;
      else if (chipPayload?.id === 'guests_225') count = 210;
      else if (guestMatch) count = parseInt(guestMatch[1], 10);

      // Check safety constraint > 225
      if (count > 225) {
        responses.push({
          id: nextId(),
          role: 'agent',
          text: `Hollis Hall Conservatory comfortably hosts up to 225 seated guests for dining and dancing to preserve an intimate, uncrowded experience. For groups larger than ${count}, we can coordinate with our estate tenting partner for the grand lawn or discuss a bespoke multi-day buyout!`,
          timestamp: nowTime(),
          sourceTag: "Capacity Standard: Max 225 seated guests",
        });
        count = 225;
      }

      this.state.guestCount = count;
      return this.presentRecommendationAndEstimate(count, nextId, nowTime);
    }

    // 8. Direct Package Selection
    if (chipPayload?.packageId) {
      const pkg = PACKAGES.find(p => p.id === chipPayload.packageId) || PACKAGES[0];
      this.state.selectedPackage = pkg;
      return this.presentEstimateCard(pkg, this.state.guestCount, nextId, nowTime);
    }

    // 9. Direct Calendar or Tour intent
    if (textLower.includes('tour') || chipPayload?.id === 'book_tour' || chipPayload?.action === 'open_tour') {
      this.state.step = 'tour_selection';
      responses.push({
        id: nextId(),
        role: 'agent',
        text: "We would be honored to welcome you to Hollis Hall! Private walkthrough tours include a 45-minute guided stroll through the 1890 Glass Conservatory, ceremony lawn, bridal cottage, and a complimentary glass of Hudson Valley sparkling wine.",
        timestamp: nowTime(),
        sourceTag: "Private Tour Schedule · 45-minute guided walkthrough",
        cardType: 'calendar_picker',
        cardData: { mode: 'tour', month: this.state.targetMonth ?? 8, year: 2027 },
      });
      return responses;
    }

    if (textLower.includes('calendar') || chipPayload?.id === 'check_dates') {
      this.state.step = 'date_selection';
      responses.push({
        id: nextId(),
        role: 'agent',
        text: "Here is our live 2027 calendar feed. Dates in green are fully open, amber shows limited availability, and grey indicates reserved celebrations.",
        timestamp: nowTime(),
        sourceTag: "Real-time 2027 Calendar Feed",
        cardType: 'calendar_picker',
        cardData: { mode: 'wedding_date', month: this.state.targetMonth ?? 8, year: 2027 },
      });
      return responses;
    }

    // 10. "Dream Day" natural vibe parsing
    if (
      textLower.includes('dream') ||
      textLower.includes('vibe') ||
      textLower.includes('sunset') ||
      textLower.includes('boho') ||
      textLower.includes('candle') ||
      textLower.includes('budget') ||
      textLower.length > 25
    ) {
      let recommendedPkg = PACKAGES[0]; // Classic
      let inferredGuests = 110;

      if (
        textLower.includes('intimate') ||
        textLower.includes('micro') ||
        textLower.includes('cozy') ||
        textLower.includes('small') ||
        textLower.includes('50') ||
        textLower.includes('40')
      ) {
        recommendedPkg = PACKAGES[2]; // Intimate Botanical
        inferredGuests = 50;
      } else if (
        textLower.includes('grand') ||
        textLower.includes('luxury') ||
        textLower.includes('weekend') ||
        textLower.includes('exclusive') ||
        textLower.includes('200') ||
        textLower.includes('rehearsal')
      ) {
        recommendedPkg = PACKAGES[1]; // Grand Estate
        inferredGuests = 180;
      }

      this.state.guestCount = inferredGuests;
      this.state.selectedPackage = recommendedPkg;

      responses.push({
        id: nextId(),
        role: 'agent',
        text: `Your celebration vision sounds enchanting! Based on your preference for an evocative atmosphere, **${recommendedPkg.name}** aligns seamlessly with your vision.`,
        timestamp: nowTime(),
        sourceTag: "Agent Recommendation · Vibe & Aesthetic Match",
      });

      return [...responses, ...this.presentEstimateCard(recommendedPkg, inferredGuests, nextId, nowTime)];
    }

    // Fallback: polite, helpful guidance
    responses.push({
      id: nextId(),
      role: 'agent',
      text: "I am here to help you design your ideal celebration at Hollis Hall Conservatory. Where would you like to begin?",
      timestamp: nowTime(),
      cardType: 'chips',
      cardData: [
        { id: 'we_have_date', label: 'We have a date in mind →', action: 'have_date' },
        { id: 'we_flexible', label: "We're flexible on dates →", action: 'flexible_dates' },
        { id: 'just_prices', label: 'Compare 2027 packages →', action: 'exploring_prices' },
        { id: 'look_booking', label: 'Look up existing booking (HH-4821) →', action: 'lookup_booking' },
      ],
    });

    return responses;
  }

  private askGuestsFlow(nextId: () => string, nowTime: () => string, text: string): ChatMessage[] {
    this.state.step = 'guests_discovery';
    return [
      {
        id: nextId(),
        role: 'agent',
        text,
        timestamp: nowTime(),
        cardType: 'chips',
        cardData: [
          { id: 'guests_50', label: 'Under 60 guests (Intimate)' },
          { id: 'guests_100', label: '80 – 120 guests (Classic)' },
          { id: 'guests_175', label: '130 – 180 guests (Grand)' },
          { id: 'guests_225', label: '200 – 225 guests (Full capacity)' },
        ],
      },
    ];
  }

  public presentRecommendationAndEstimate(
    guestCount: number,
    nextId: () => string,
    nowTime: () => string
  ): ChatMessage[] {
    let pkg = PACKAGES[0]; // Glasshouse Evening
    if (guestCount <= 60) {
      pkg = PACKAGES[2]; // Intimate Botanical
    } else if (guestCount > 120) {
      pkg = PACKAGES[1]; // Grand Estate Celebration
    }

    this.state.selectedPackage = pkg;
    this.state.step = 'estimate_presented';

    const estimate = calculateEstimate({
      packageId: pkg.id,
      guestCount,
      month: this.state.targetMonth ?? 8,
      dayOfWeek: 6, // Saturday
    });
    this.state.currentEstimate = estimate;

    return [
      {
        id: nextId(),
        role: 'agent',
        text: `For a celebration with ${guestCount} guests, our recommended match is **${pkg.name}**. It offers ${pkg.bestFor.toLowerCase()}`,
        timestamp: nowTime(),
        sourceTag: "Package Match: Capacity & Experience Fit",
      },
      {
        id: nextId(),
        role: 'agent',
        text: `Here is a live transparent cost estimate breakdown. You can drag the guest slider to explore how numbers adjust:`,
        timestamp: nowTime(),
        cardType: 'estimate_card',
        cardData: {
          package: pkg,
          estimate,
          guestCount,
        },
      },
    ];
  }

  public presentEstimateCard(
    pkg: VenuePackage,
    guestCount: number,
    nextId: () => string,
    nowTime: () => string
  ): ChatMessage[] {
    this.state.selectedPackage = pkg;
    this.state.step = 'estimate_presented';

    const estimate = calculateEstimate({
      packageId: pkg.id,
      guestCount,
      month: this.state.targetMonth ?? 8,
      dayOfWeek: 6,
    });
    this.state.currentEstimate = estimate;

    return [
      {
        id: nextId(),
        role: 'agent',
        text: `Here is the transparent cost estimate for **${pkg.name}** for ${guestCount} guests:`,
        timestamp: nowTime(),
        cardType: 'estimate_card',
        cardData: {
          package: pkg,
          estimate,
          guestCount,
        },
      },
    ];
  }
}
