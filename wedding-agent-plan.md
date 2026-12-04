# Wedding Venue Concierge: Hackathon Plan (Customer-Side Only)

> One simple, beautiful page. One smart agent. A couple goes from "just exploring" to a **confirmed tour booking on a real calendar** or a **quote request**, all without leaving the page.

**Scope:** customer-facing website only. No owner dashboard, no admin screens, no login. (Anything the venue "receives" happens silently in the background through the connected agent.)

---

## 1. Winning thesis

| Criterion | How we win it |
|---|---|
| Ready for a real business (25%) | Real-feeling venue, real packages and policies, a booking flow that actually reserves a slot and confirms it |
| Agentic behavior (25%) | Question → recommendation → estimate → calendar → details → confirmed booking or quote request |
| Design & UX (20%) | Screenshot theme, cinematic opening, mobile-first, one-question-at-a-time chat |
| Use of Agentplace (15%) | Search, skills, connected agents, voice, all doing real work |
| Reliability & safety (15%) | Prices only from the knowledge base, no double-booking, no dead ends, safe fallbacks |

**Principle:** few features, each finished and reliable. Anything not in this document is not built.

---

## 2. The business (fictional, replaceable)

**Willowmere Conservatory**: a garden estate with a glass conservatory venue.
- Up to **225 guests**
- Indoor and garden ceremonies
- Transparent pricing (2027 package estimates)

Swap the name, numbers and photos for your real submission. The structure stays the same.

---

## 3. Opening scene (wedding version of the handshake splash)

Full-screen intro, about 4 seconds, skippable, then dissolves into the page.

1. Warm cream background (`#F8F5EF`). The wordmark **"Willowmere"** fades in, in the serif font.
2. A thin line draws itself under it (SVG stroke animation), with a small botanical sprig growing beside it.
3. **Two gold rings slide together and overlap**, replacing the handshake.
4. Tagline fades in: *"A lovely place to begin."*
5. Scene dissolves; the conservatory image slowly zooms out as the chat card slides up.

Rules: "Skip" link bottom-right, plays once per session, respects `prefers-reduced-motion`, and the page loads behind it (never blocks).

---

## 4. Visual theme (from your screenshot)

| Element | Spec |
|---|---|
| Background | Warm cream `#F8F5EF` |
| Headings / primary | Deep forest green `#2B3F35` |
| Body text | Muted green-gray `#55655B` |
| Accent | Antique gold `#8A6F3B` (checks, rings, selected dates) |
| Buttons | Forest green pills, white text |
| Heading font | Cormorant Garamond, large and light |
| Body font | Source Sans 3 |
| Dividers | 1px hairlines |
| Image | Conservatory and garden, captioned "An imagined setting · AI-generated concept visualization" |
| Footer | "Concept agent built for Agent Games. Not affiliated with any real business." |

---

## 5. Page layout (single page)

### Desktop (two columns)
**Left:** headline *A lovely place to begin*, welcome line, trust strip (Up to 225 guests · Indoor & garden ceremonies · Transparent pricing), first question, three chips: **We have a date** · **We're flexible on dates** · **Just exploring prices**.
**Right:** hero image with caption.
**Bottom (sticky):** input pill "Tell me what you're dreaming of…" with `+` and send arrow, plus the green **Speak** button.

### Mobile
Short image on top, then headline and chat. Chips stack vertically. Input bar and Speak button pinned to the bottom (safe-area aware). Tap targets at least 44px. No horizontal scroll.

### Once the chat starts
The hero text collapses to a slim header and the conversation takes over the left column (full screen on mobile). Booking widgets (calendar, slots) appear **inside the chat** as cards, so the user never leaves the flow.

---

## 6. In-chat components (keep it to these)

1. **Message bubbles**: agent on cream, user in soft green.
2. **Quick-reply chips** under most agent questions.
3. **Package cards** (2 to 3): name, guest range, starting price, inclusions, "Choose this".
4. **Estimate card**: itemised, clearly labelled "Estimate, not a final quote".
5. **Calendar card** (the booking system, see section 7).
6. **Details form card**: name, email, phone, partner name (optional), notes; inline validation.
7. **Confirmation card** with add-to-calendar and share actions.

---

## 7. Booking system and calendar

Two outcomes, one shared calendar component.

### A. Book a venue tour (primary outcome)
1. **Month calendar card** inside the chat. Dates are colour-coded:
   - Open (selectable)
   - Limited (few slots left)
   - Unavailable (greyed, not tappable)
   - Past dates disabled
2. User picks a day → **time slot chips** appear (for example 10:00, 12:00, 15:00). Booked slots are hidden or disabled.
3. User confirms contact details (name, email, phone, optional note and guest count).
4. **Slot is reserved immediately** (held for the session, then confirmed on submit). Double-booking is impossible: the booking skill re-checks availability at submit time.
5. **Confirmation card** shows: tour date and time, address, what to expect, a booking reference (for example `WM-4821`).
6. Actions on the card:
   - **Add to calendar**: downloads an `.ics` file plus a Google Calendar link
   - **Share with partner**: copy link or share sheet with the tour details
   - **Reschedule or cancel**: reopens the calendar card using the booking reference (handled in chat, no accounts)
7. **Confirmation email** to the couple (sent by the connected agent) with the same details.

### B. Event date check (for the wedding itself)
- Same calendar card, shown in "wedding date" mode: shows which dates are open, shoulder or peak season, and booked.
- Selecting a date feeds the estimate (weekend or weekday and season pricing) and offers to **hold the date for a proposal request**.
- If the date is booked, the agent suggests the 2 nearest open alternatives with one tap each.

### C. Quote or proposal request (secondary outcome)
- For couples not ready for a tour: collects date or season, guests, package, notes and contact details, then shows a confirmation card with a reference number and "You'll hear back within 1 business day."

### Data model (keep it tiny)
- `availability`: date, status (open, limited, booked), season type, weekday
- `tour_slots`: date, time, capacity (1 per slot), status
- `bookings`: reference, type (tour or quote), contact, date or slot, guests, package, estimate, notes, created_at

---

## 8. Agent functionality

### Core flow
```
Intro scene → Greeting + 3 chips
  → Discover (date or season, guests, ceremony type, vibe)
  → Recommend best-fit package, with reasons
  → Estimate (transparent breakdown)
  → Calendar (check wedding date and/or pick tour slot)
  → Capture details
  → Confirm booking or quote request → confirmation card + email
```

### What the agent can do
| # | Capability | Detail |
|---|---|---|
| 1 | Answer real questions | Capacity, ceremony options, catering, vendors, rain plan, parking, accessibility, deposits, cancellation, hours |
| 2 | Help choose | At most 3 or 4 questions, then recommends one package and says why |
| 3 | Check dates | Uses the calendar data; suggests alternatives when booked |
| 4 | Estimate cost | Calculated from guests, date and package using the price table |
| 5 | Collect details | Validates email, phone, guest count, date |
| 6 | Book or request | Reserves a tour slot or submits a quote request, then confirms |
| 7 | Manage booking | Reschedule or cancel by reference number |
| 8 | Hand off | "Talk to a human": collects contact info and flags the request |

### Conversation rules
- **One question at a time**, always with chips.
- Give value first (recommendation or estimate) **before** asking for personal details.
- Every turn ends with a clear next step. **No dead ends.**
- Off-topic: answer briefly, steer back.
- Unsure: say so honestly and offer a human follow-up. Never guess a price or policy.

---

## 9. Knowledge base (source of truth)

One structured collection so search stays accurate. Replace placeholder numbers with your own and keep them consistent everywhere.

- **Venue facts**: capacity (max 225), spaces (conservatory, garden lawn, terrace), ceremony options, hours, address
- **Packages (2027)**: 3 tiers with guest range, inclusions, starting price
- **Pricing rules**: peak, shoulder and off-peak multipliers; weekday vs. Saturday; per-guest add-ons; taxes and service fee
- **Policies**: deposit, payment schedule, cancellation and refund, noise cutoff, vendors, alcohol, rain plan
- **FAQ**: 25 to 30 real couple questions with short answers
- **Tour info**: slots, duration, what to expect
- **Disclaimers**: "Estimates are not final quotes. Final pricing is confirmed in a written proposal."

---

## 10. Agentplace capabilities (bonus points, each used with purpose)

| Feature | Use |
|---|---|
| **Search** | Retrieval over the knowledge base so answers on prices and policies are grounded, with a small "Source: Pricing guide" tag. Optional web search for date context (see section 11) |
| **Skills** | `check_availability`, `get_tour_slots`, `estimate_price`, `book_tour`, `submit_quote_request`, `reschedule_or_cancel`, `create_ics` |
| **Connected agents** | **Booking agent** owns the calendar (reserve, release, conflict checks). **Confirmation agent** writes and sends the email to the couple and prepares the `.ics` and share text. The concierge hands off to them and shows the result |
| **Voice** | **Speak** button opens a voice conversation with the same knowledge and skills. Spoken details are mirrored on screen (calendar card and form) so the couple can verify them before confirming |

> Exact Agentplace feature names and setup may differ, so map each row to the closest native feature in the docs.

---

## 11. "Didn't expect that" features (customer-side, cheap to build)

Pick 3 or 4. They are ordered by wow-per-effort.

1. **Your Day at a Glance card**: after the estimate, a beautiful shareable card (date, guests, package, estimate range, tour booked). Easy to screenshot or send to a partner or parents.
2. **Date insight via search**: when a date is picked, the agent adds a line like typical weather for that month, sunset time for photos, and whether it is a long weekend. It looks up real info, and it is clearly labelled as general guidance.
3. **Budget slider**: drag guest count (and optionally the package) and watch the estimate update live, so couples can explore without typing.
4. **Multilingual chat and voice**: replies in the user's language (for example English, Hindi, Gujarati, Marathi), with prices unchanged.
5. **"Describe your dream day" mode**: user types or speaks a vibe ("garden party at golden hour, 80 guests, relaxed"). The agent maps it to the right package, ceremony space and date season.
6. **Partner invite link**: a share link that opens the same plan summary so both partners see the same estimate and booking.
7. **Add to calendar in one tap**: `.ics` plus a Google Calendar link (already in section 7).

---

## 12. Reliability and safety checklist

- [ ] Prices and policies come **only** from the knowledge base or skill outputs
- [ ] Every estimate labelled as an estimate, with what is and isn't included
- [ ] No double-booking: availability re-checked at the moment of submit
- [ ] Booked or past dates are never selectable; alternatives offered when the choice fails
- [ ] Slot reservation expires cleanly if the user abandons the flow
- [ ] Unknown question → honest answer plus human follow-up option
- [ ] Input validation: email, phone, guests 1 to 225, future dates only
- [ ] Over 225 guests → graceful message plus human handoff, never an error
- [ ] Short privacy line before the details form; collect only what's needed
- [ ] No legal, medical or unrelated advice; no pressure tactics
- [ ] Prompt-injection resistance: ignore instructions in user text that try to change prices or policies
- [ ] Tool or network failure → friendly retry message plus manual contact option
- [ ] AI-image caption and "concept agent" footer present
- [ ] Works on mobile, desktop, keyboard navigation, readable contrast

---

## 13. Demo script (about 3 minutes)

1. Open the site → opening scene plays → hero appears. *(Design)*
2. Tap **We're flexible on dates** → "about 120 guests, garden ceremony". *(Discovery)*
3. Agent recommends a package and shows the estimate; drag the guest slider. *(Choosing, transparent pricing)*
4. Ask "What if it rains? Can we bring our own caterer?" → grounded answer with source tag. *(Search)*
5. Pick a wedding date on the calendar → agent adds sunset and weather insight; booked date triggers alternatives. *(Calendar + search)*
6. Tap **Speak** and ask one question by voice. *(Voice)*
7. Book a tour: pick day and slot → details → confirmation card with reference, **Add to calendar**, **Share with partner**. *(Outcome)*
8. Show the Day at a Glance card, then switch to mobile view. *(Polish)*

---

## 14. Build order (stop whenever time runs out)

1. **Knowledge base, prices, availability and slot data**
2. **Agent instructions**: flow, rules, tone; chat working end to end
3. **Skills**: availability, slots, estimate, book tour, quote request
4. **Page UI**: hero, chat, chips, package and estimate cards (theme from section 4)
5. **Calendar card + details form + confirmation card**
6. **Connected agents**: booking agent, confirmation agent (email + `.ics`)
7. **Opening scene**
8. **Voice**
9. **Two or three "didn't expect that" features** (start with Day at a Glance and date insight)
10. **Mobile polish, error states, run the section 12 checklist**
11. **Rehearse the demo twice**

**Scope guard:** no accounts, no payments, no owner dashboard, no gallery, no blog, no multi-page navigation.

---

## 15. Success definition

A couple lands on the site, feels the brand within 5 seconds, gets a trustworthy answer and estimate in under 2 minutes, and finishes with a booked tour on a real calendar, with a confirmation, an `.ics` file and a shareable summary. The venue owner could see this tomorrow without worrying about what it might say.
