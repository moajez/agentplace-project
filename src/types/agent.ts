import { DayEstimate, VenuePackage } from '../data/knowledgeBase';

export type MessageRole = 'agent' | 'user' | 'system';

export type CardType =
  | 'chips'
  | 'package_picker'
  | 'estimate_card'
  | 'calendar_picker'
  | 'details_form'
  | 'confirmation_card'
  | 'day_glance_card'
  | 'booking_lookup_card'
  | 'addon_calculator';

export interface QuickChip {
  id: string;
  label: string;
  actionPayload?: any;
}

export interface BookingRecord {
  reference: string;
  type: 'tour' | 'quote';
  coupleName: string;
  partnerName?: string;
  email: string;
  phone: string;
  guestCount: number;
  packageId?: string;
  packageName?: string;
  weddingDate?: string;
  tourDate?: string;
  tourTime?: string;
  estimate?: DayEstimate;
  notes?: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  role: MessageRole;
  text: string;
  timestamp: string;
  sourceTag?: string;
  cardType?: CardType;
  cardData?: any;
}

export interface AgentConversationState {
  step:
    | 'initial'
    | 'date_discovery'
    | 'guests_discovery'
    | 'package_recommended'
    | 'estimate_presented'
    | 'date_selection'
    | 'tour_selection'
    | 'details_capture'
    | 'confirmed';
  selectedDate?: string;
  targetMonth?: number;
  guestCount: number;
  selectedPackage?: VenuePackage;
  currentEstimate?: DayEstimate;
  tourDate?: string;
  tourTime?: string;
  bookingRecord?: BookingRecord;
  hasSpoken?: boolean;
}
