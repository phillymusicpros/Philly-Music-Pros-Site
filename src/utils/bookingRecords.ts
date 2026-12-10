export type MonthOrganizationMode = 'submission' | 'event';

export interface BookingSubmissionRecord {
  refCode: string;
  submittedAtIso: string;
  fullName: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  regionLabel: string;
  venueName: string;
  ensembleLabel: string;
  instrumentation: string;
  hours: number;
  outdoorLargeEvent: boolean;
  baseRate: number;
  extraHoursCost: number;
  cartageFee: number;
  cartageDetail: string;
  travelFee: number;
  estimatedTotal: number;
  noticeModeLabel: string;
  requestedMusicianText: string;
  requestMixedGenre: boolean;
  mixedGenreStyles: string[];
  repertoireSelections: string;
  customSong: string;
  notes: string;
  additionalComments: string;
  formattedSummary: string;
  driveSync?: {
    syncedAtIso: string;
    monthKey: string;
    monthFolderName: string;
    rootFolderId: string;
    rootFolderUrl: string;
    monthFolderId: string;
    monthFolderUrl: string;
    spreadsheetId: string;
    spreadsheetName: string;
    spreadsheetUrl: string;
    documentId: string;
    documentUrl: string;
    organizationMode: MonthOrganizationMode;
  };
}

const STORAGE_KEY = 'pmp_booking_requests_v1';

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export function resolveBookingMonthInfo(
  record: Pick<BookingSubmissionRecord, 'submittedAtIso' | 'eventDate'>,
  mode: MonthOrganizationMode = 'submission'
): { monthKey: string; monthTitle: string; folderName: string; spreadsheetName: string } {
  let year: number;
  let monthIndex: number; // 0-based

  if (mode === 'event' && /^\d{4}-\d{2}/.test(record.eventDate)) {
    const [yStr, mStr] = record.eventDate.split('-');
    year = Number(yStr);
    monthIndex = Math.max(0, Math.min(11, Number(mStr) - 1));
  } else {
    const d = new Date(record.submittedAtIso || Date.now());
    year = d.getFullYear();
    monthIndex = d.getMonth();
  }

  const mm = String(monthIndex + 1).padStart(2, '0');
  const monthTitle = `${MONTH_NAMES[monthIndex]} ${year}`;
  const monthKey = `${year}-${mm}`;

  return {
    monthKey,
    monthTitle,
    folderName: `${monthKey} — ${monthTitle}`,
    spreadsheetName: `Booking Requests — ${monthTitle}`,
  };
}

export function loadBookingSubmissions(): BookingSubmissionRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveBookingSubmission(record: BookingSubmissionRecord): BookingSubmissionRecord[] {
  const existing = loadBookingSubmissions().filter((item) => item.refCode !== record.refCode);
  const next = [record, ...existing];
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors cleanly
  }
  return next;
}

export function updateBookingSubmissionSync(
  refCode: string,
  driveSync: BookingSubmissionRecord['driveSync']
): BookingSubmissionRecord[] {
  const next = loadBookingSubmissions().map((item) =>
    item.refCode === refCode ? { ...item, driveSync } : item
  );
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors cleanly
  }
  return next;
}
