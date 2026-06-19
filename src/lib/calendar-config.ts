const STORAGE_KEY = "hub:calendar-id";

// Google Calendar's public embed URL needs the calendar's ID (usually your
// Gmail address for the primary calendar, or a long string for secondary
// calendars — found in Google Calendar settings under "Integrate calendar").
// Stored locally for now; moves to the user's settings row once Supabase
// auth is in place.

export function getStoredCalendarId(): string {
  if (typeof window === "undefined") return "";
  try {
    return localStorage.getItem(STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

export function setStoredCalendarId(id: string) {
  try {
    localStorage.setItem(STORAGE_KEY, id);
  } catch {
    /* ignore */
  }
}

export function buildEmbedUrl(calendarId: string): string {
  const encoded = encodeURIComponent(calendarId);
  return `https://calendar.google.com/calendar/embed?src=${encoded}&ctz=America%2FNew_York&showTitle=0&showPrint=0&showCalendars=0`;
}
