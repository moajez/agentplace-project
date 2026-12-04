export interface CalendarEvent {
  title: string;
  description: string;
  location: string;
  startDate: Date;
  durationMinutes: number;
}

export function generateICS(event: CalendarEvent): string {
  const pad = (n: number) => (n < 10 ? '0' + n : '' + n);
  const formatDate = (date: Date) => {
    return (
      date.getUTCFullYear() +
      pad(date.getUTCMonth() + 1) +
      pad(date.getUTCDate()) +
      'T' +
      pad(date.getUTCHours()) +
      pad(date.getUTCMinutes()) +
      pad(date.getUTCSeconds()) +
      'Z'
    );
  };

  const endDate = new Date(event.startDate.getTime() + event.durationMinutes * 60000);
  const now = new Date();

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Hollis Hall Conservatory//Wedding Tour//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:hollishall-${Date.now()}@hollishallestate.com`,
    `DTSTAMP:${formatDate(now)}`,
    `DTSTART:${formatDate(event.startDate)}`,
    `DTEND:${formatDate(endDate)}`,
    `SUMMARY:${event.title}`,
    `DESCRIPTION:${event.description.replace(/\n/g, '\\n')}`,
    `LOCATION:${event.location}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

export function downloadICS(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function getGoogleCalendarUrl(event: CalendarEvent): string {
  const pad = (n: number) => (n < 10 ? '0' + n : '' + n);
  const formatGDate = (d: Date) =>
    d.getUTCFullYear() +
    pad(d.getUTCMonth() + 1) +
    pad(d.getUTCDate()) +
    'T' +
    pad(d.getUTCHours()) +
    pad(d.getUTCMinutes()) +
    pad(d.getUTCSeconds()) +
    'Z';

  const endDate = new Date(event.startDate.getTime() + event.durationMinutes * 60000);
  const dates = `${formatGDate(event.startDate)}/${formatGDate(endDate)}`;

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    details: event.description,
    location: event.location,
    dates: dates,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

import { BookingRecord } from '../types/agent';

const BOOKINGS_KEY = 'hh_estate_bookings_v1';

export function saveBooking(booking: BookingRecord): void {
  try {
    const existing = getAllBookings();
    const filtered = existing.filter((b) => b.reference !== booking.reference);
    filtered.unshift(booking);
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(filtered));
  } catch (e) {
    console.error('Failed to save booking to storage', e);
  }
}

export function getBooking(reference: string): BookingRecord | null {
  try {
    const list = getAllBookings();
    const cleanRef = reference.toUpperCase().trim();
    return list.find((b) => b.reference.toUpperCase() === cleanRef) || null;
  } catch (e) {
    return null;
  }
}

export function getAllBookings(): BookingRecord[] {
  try {
    const data = localStorage.getItem(BOOKINGS_KEY);
    if (!data) {
      // Seed a sample booking so the user can immediately test "Look up HH-4821"
      const sample: BookingRecord = {
        reference: 'HH-4821',
        type: 'tour',
        coupleName: 'Elena & Julian',
        partnerName: 'Julian Vance',
        email: 'elena.vance@example.com',
        phone: '(555) 234-8901',
        guestCount: 110,
        packageId: 'glasshouse_evening',
        packageName: 'The Glasshouse Evening',
        tourDate: '2027-09-18',
        tourTime: '2:30 PM',
        notes: 'Interested in outdoor ceremony on the lawn and candlelit dinner inside the conservatory.',
        createdAt: new Date().toISOString(),
      };
      localStorage.setItem(BOOKINGS_KEY, JSON.stringify([sample]));
      return [sample];
    }
    return JSON.parse(data);
  } catch (e) {
    return [];
  }
}

export function cancelBooking(reference: string): boolean {
  try {
    const list = getAllBookings();
    const cleanRef = reference.toUpperCase().trim();
    const filtered = list.filter((b) => b.reference.toUpperCase() !== cleanRef);
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(filtered));
    return filtered.length < list.length;
  } catch (e) {
    return false;
  }
}

export function rescheduleBooking(
  reference: string,
  newDate: string,
  newTime: string
): BookingRecord | null {
  try {
    const list = getAllBookings();
    const cleanRef = reference.toUpperCase().trim();
    const idx = list.findIndex((b) => b.reference.toUpperCase() === cleanRef);
    if (idx === -1) return null;
    list[idx] = {
      ...list[idx],
      tourDate: newDate,
      tourTime: newTime,
    };
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(list));
    return list[idx];
  } catch (e) {
    return null;
  }
}
