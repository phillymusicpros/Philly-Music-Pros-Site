import {
  BookingSubmissionRecord,
  MonthOrganizationMode,
  resolveBookingMonthInfo,
} from '../utils/bookingRecords';

const DRIVE_API = 'https://www.googleapis.com/drive/v3';
const DRIVE_UPLOAD_API = 'https://www.googleapis.com/upload/drive/v3';
const SHEETS_API = 'https://sheets.googleapis.com/v4';

const ROOT_FOLDER_NAME = 'Booking Requests';
const FOLDER_MIME = 'application/vnd.google-apps.folder';
const SPREADSHEET_MIME = 'application/vnd.google-apps.spreadsheet';
const DOC_MIME = 'application/vnd.google-apps.document';

export const BOOKING_SHEET_HEADERS = [
  'Reference ID',
  'Submitted At',
  'Calendar Month',
  'Client Name',
  'Client Email',
  'Phone',
  'Occasion Type',
  'Event Date',
  'Venue',
  'Region',
  'Ensemble',
  'Instrumentation / Voice Parts',
  'Duration (Hours)',
  'Outdoors 100+ Guests Consultation',
  'Base Rate ($)',
  'Additional Hours ($)',
  'Cartage Fee ($)',
  'Travel Fee ($)',
  'Estimated Total ($)',
  'Timeline Notice Status',
  'Requested Roster Musician',
  'Mixed-Genre Requested',
  'Mixed-Genre Styles',
  'Attached Repertoire',
  'Custom Song / Transcription',
  'Ceremony & Logistics Notes',
  'Additional Comments & Requested Attire',
];

export interface DriveMonthOverview {
  monthFolderId: string;
  monthFolderName: string;
  monthFolderUrl: string;
  spreadsheet: {
    id: string;
    name: string;
    url: string;
  } | null;
  documentCount: number;
}

export interface DriveWorkspaceOverview {
  rootFolderId: string;
  rootFolderUrl: string;
  months: DriveMonthOverview[];
}

export class DriveAuthExpiredError extends Error {
  constructor(message = 'Your Google session expired. Please sign in with Google again.') {
    super(message);
    this.name = 'DriveAuthExpiredError';
  }
}

interface DriveFileItem {
  id: string;
  name: string;
  mimeType: string;
  webViewLink?: string;
}

function escapeDriveQueryValue(val: string): string {
  return val.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

async function driveJsonFetch<T>(url: string, token: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(init.headers || {}),
    },
  });

  if (res.status === 401) {
    throw new DriveAuthExpiredError();
  }

  if (!res.ok) {
    let message = `Google API request failed (${res.status})`;
    try {
      const data = await res.json();
      if (data?.error?.message) {
        message = data.error.message;
      }
    } catch {
      // Ignore parse failure
    }
    throw new Error(message);
  }

  return res.json() as Promise<T>;
}

async function findChildItem(
  token: string,
  name: string,
  parentId: string,
  mimeType: string
): Promise<DriveFileItem | null> {
  const q = [
    `name = '${escapeDriveQueryValue(name)}'`,
    `'${escapeDriveQueryValue(parentId)}' in parents`,
    `mimeType = '${escapeDriveQueryValue(mimeType)}'`,
    'trashed = false',
  ].join(' and ');

  const params = new URLSearchParams({
    q,
    fields: 'files(id, name, mimeType, webViewLink)',
    pageSize: '10',
    spaces: 'drive',
  });

  const data = await driveJsonFetch<{ files: DriveFileItem[] }>(
    `${DRIVE_API}/files?${params.toString()}`,
    token
  );

  return data.files?.[0] || null;
}

async function ensureFolder(
  token: string,
  name: string,
  parentId: string
): Promise<DriveFileItem> {
  const existing = await findChildItem(token, name, parentId, FOLDER_MIME);
  if (existing) return existing;

  return driveJsonFetch<DriveFileItem>(
    `${DRIVE_API}/files?fields=id,name,mimeType,webViewLink`,
    token,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        mimeType: FOLDER_MIME,
        parents: [parentId],
      }),
    }
  );
}

function buildMultipartBody(
  metadata: Record<string, unknown>,
  contentMimeType: string,
  contentText: string
): { body: string; boundary: string } {
  const boundary = `pmp_boundary_${Date.now()}_${Math.random().toString(16).slice(2)}`;
  const body =
    `--${boundary}\r\n` +
    'Content-Type: application/json; charset=UTF-8\r\n\r\n' +
    `${JSON.stringify(metadata)}\r\n` +
    `--${boundary}\r\n` +
    `Content-Type: ${contentMimeType}; charset=UTF-8\r\n\r\n` +
    `${contentText}\r\n` +
    `--${boundary}--`;
  return { body, boundary };
}

function toCsvCell(val: string | number | boolean): string {
  const str = String(val ?? '');
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function toCsvRow(values: Array<string | number | boolean>): string {
  return values.map(toCsvCell).join(',');
}

function parseCsvFirstColumnRefs(csvText: string): Set<string> {
  const refs = new Set<string>();
  const lines = csvText.split(/\r?\n/);
  for (const line of lines) {
    if (!line.trim()) continue;
    let firstCell = '';
    if (line.startsWith('"')) {
      const endQuote = line.indexOf('"', 1);
      firstCell = endQuote > 0 ? line.slice(1, endQuote) : '';
    } else {
      const commaIdx = line.indexOf(',');
      firstCell = commaIdx >= 0 ? line.slice(0, commaIdx) : line;
    }
    if (firstCell && firstCell !== 'Reference ID') {
      refs.add(firstCell.trim());
    }
  }
  return refs;
}

function buildRecordRow(record: BookingSubmissionRecord, monthTitle: string): Array<string | number> {
  const submittedReadable = new Date(record.submittedAtIso).toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
  return [
    record.refCode,
    submittedReadable,
    monthTitle,
    record.fullName,
    record.email,
    record.phone || 'Not provided',
    record.eventType,
    record.eventDate,
    record.venueName || 'TBD',
    record.regionLabel,
    record.ensembleLabel,
    record.instrumentation,
    record.hours,
    record.outdoorLargeEvent ? 'Yes (Discuss Sound / Client Crew PA)' : 'No',
    record.baseRate,
    record.extraHoursCost,
    record.cartageFee,
    record.travelFee,
    record.estimatedTotal,
    record.noticeModeLabel,
    record.requestedMusicianText || 'None',
    record.requestMixedGenre ? 'Yes' : 'No',
    record.mixedGenreStyles.join(', ') || 'Classical only',
    record.repertoireSelections,
    record.customSong || 'None',
    record.notes || 'None',
    record.additionalComments || 'Standard concert black attire',
  ];
}

async function upsertMonthlySpreadsheetViaSheetsApi(
  token: string,
  spreadsheet: DriveFileItem,
  record: BookingSubmissionRecord,
  monthTitle: string
): Promise<boolean> {
  // Always read metadata first to inspect actual first sheet tab title (never hardcode Sheet1)
  const metaRes = await fetch(
    `${SHEETS_API}/spreadsheets/${spreadsheet.id}?fields=sheets.properties.title`,
    { headers: { Authorization: `Bearer ${token}` } }
  );

  if (metaRes.status === 401) throw new DriveAuthExpiredError();
  if (!metaRes.ok) return false; // Fall back to Drive CSV update if Sheets API is disabled

  const meta = (await metaRes.json()) as {
    sheets?: Array<{ properties?: { title?: string } }>;
  };
  const sheetTitle = meta.sheets?.[0]?.properties?.title;
  if (!sheetTitle) return false;

  const escapedTab = `'${sheetTitle.replace(/'/g, "''")}'`;
  const existingRes = await fetch(
    `${SHEETS_API}/spreadsheets/${spreadsheet.id}/values/${encodeURIComponent(`${escapedTab}!A:A`)}`,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  if (existingRes.status === 401) throw new DriveAuthExpiredError();
  if (!existingRes.ok) return false;

  const existingData = (await existingRes.json()) as { values?: string[][] };
  const colA = existingData.values || [];

  const rowsToAppend: Array<Array<string | number>> = [];
  if (colA.length === 0) {
    rowsToAppend.push(BOOKING_SHEET_HEADERS);
  }

  const alreadyExists = colA.some((r) => (r[0] || '').trim() === record.refCode);
  if (!alreadyExists) {
    rowsToAppend.push(buildRecordRow(record, monthTitle));
  }

  if (rowsToAppend.length === 0) return true;

  const appendRes = await fetch(
    `${SHEETS_API}/spreadsheets/${spreadsheet.id}/values/${encodeURIComponent(
      `${escapedTab}!A1`
    )}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ values: rowsToAppend }),
    }
  );

  if (appendRes.status === 401) throw new DriveAuthExpiredError();
  return appendRes.ok;
}

async function ensureMonthlySpreadsheetAndAppendRow(
  token: string,
  monthFolderId: string,
  spreadsheetName: string,
  monthTitle: string,
  record: BookingSubmissionRecord
): Promise<DriveFileItem> {
  const rowValues = buildRecordRow(record, monthTitle);
  const existing = await findChildItem(token, spreadsheetName, monthFolderId, SPREADSHEET_MIME);

  if (!existing) {
    // Create native Google Spreadsheet directly inside the monthly Drive folder from CSV header + first row
    const initialCsv = `${toCsvRow(BOOKING_SHEET_HEADERS)}\n${toCsvRow(rowValues)}\n`;
    const { body, boundary } = buildMultipartBody(
      {
        name: spreadsheetName,
        mimeType: SPREADSHEET_MIME,
        parents: [monthFolderId],
      },
      'text/csv',
      initialCsv
    );

    const created = await driveJsonFetch<DriveFileItem>(
      `${DRIVE_UPLOAD_API}/files?uploadType=multipart&fields=id,name,mimeType,webViewLink`,
      token,
      {
        method: 'POST',
        headers: { 'Content-Type': `multipart/related; boundary=${boundary}` },
        body,
      }
    );
    return created;
  }

  // Try Sheets API v4 first; if disabled on GCP project, fall back to Drive v3 CSV export + media update
  const updatedViaSheets = await upsertMonthlySpreadsheetViaSheetsApi(
    token,
    existing,
    record,
    monthTitle
  );
  if (updatedViaSheets) {
    return existing;
  }

  // Fallback: Export existing CSV via Drive v3, append new row if absent, and upload updated CSV
  const exportRes = await fetch(
    `${DRIVE_API}/files/${existing.id}/export?mimeType=text/csv`,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  if (exportRes.status === 401) throw new DriveAuthExpiredError();
  if (!exportRes.ok) {
    throw new Error(`Could not read existing monthly spreadsheet (${exportRes.status}).`);
  }

  let currentCsv = await exportRes.text();
  const existingRefs = parseCsvFirstColumnRefs(currentCsv);
  if (existingRefs.has(record.refCode)) {
    return existing;
  }

  if (!currentCsv.trim()) {
    currentCsv = `${toCsvRow(BOOKING_SHEET_HEADERS)}\n`;
  } else if (!currentCsv.endsWith('\n')) {
    currentCsv += '\n';
  }
  const updatedCsv = `${currentCsv}${toCsvRow(rowValues)}\n`;

  const updated = await driveJsonFetch<DriveFileItem>(
    `${DRIVE_UPLOAD_API}/files/${existing.id}?uploadType=media&fields=id,name,mimeType,webViewLink`,
    token,
    {
      method: 'PATCH',
      headers: { 'Content-Type': 'text/csv; charset=UTF-8' },
      body: updatedCsv,
    }
  );

  return {
    ...existing,
    ...updated,
  };
}

async function ensureBookingRequestDocument(
  token: string,
  monthFolderId: string,
  record: BookingSubmissionRecord
): Promise<DriveFileItem> {
  const safeClient = record.fullName.replace(/[\\/:*?"<>|]/g, '').trim() || 'Client';
  const docName = `${record.refCode} — ${safeClient} (${record.eventDate})`;

  const existing = await findChildItem(token, docName, monthFolderId, DOC_MIME);
  if (existing) return existing;

  const { body, boundary } = buildMultipartBody(
    {
      name: docName,
      mimeType: DOC_MIME,
      parents: [monthFolderId],
    },
    'text/plain',
    record.formattedSummary
  );

  return driveJsonFetch<DriveFileItem>(
    `${DRIVE_UPLOAD_API}/files?uploadType=multipart&fields=id,name,mimeType,webViewLink`,
    token,
    {
      method: 'POST',
      headers: { 'Content-Type': `multipart/related; boundary=${boundary}` },
      body,
    }
  );
}

export async function syncBookingRequestToGoogleDrive(
  token: string,
  record: BookingSubmissionRecord,
  organizationMode: MonthOrganizationMode = 'submission'
): Promise<NonNullable<BookingSubmissionRecord['driveSync']>> {
  const monthInfo = resolveBookingMonthInfo(record, organizationMode);

  // 1. Ensure root "Booking Requests" folder
  const rootFolder = await ensureFolder(token, ROOT_FOLDER_NAME, 'root');

  // 2. Ensure monthly subfolder inside "Booking Requests"
  const monthFolder = await ensureFolder(token, monthInfo.folderName, rootFolder.id);

  // 3. Ensure individual Google Doc for this booking request inside the monthly folder
  const requestDoc = await ensureBookingRequestDocument(token, monthFolder.id, record);

  // 4. Ensure monthly Google Spreadsheet (one per calendar month) and append/sync row
  const monthlySheet = await ensureMonthlySpreadsheetAndAppendRow(
    token,
    monthFolder.id,
    monthInfo.spreadsheetName,
    monthInfo.monthTitle,
    record
  );

  return {
    syncedAtIso: new Date().toISOString(),
    monthKey: monthInfo.monthKey,
    monthFolderName: monthInfo.folderName,
    rootFolderId: rootFolder.id,
    rootFolderUrl: rootFolder.webViewLink || `https://drive.google.com/drive/folders/${rootFolder.id}`,
    monthFolderId: monthFolder.id,
    monthFolderUrl: monthFolder.webViewLink || `https://drive.google.com/drive/folders/${monthFolder.id}`,
    spreadsheetId: monthlySheet.id,
    spreadsheetName: monthInfo.spreadsheetName,
    spreadsheetUrl:
      monthlySheet.webViewLink || `https://docs.google.com/spreadsheets/d/${monthlySheet.id}/edit`,
    documentId: requestDoc.id,
    documentUrl: requestDoc.webViewLink || `https://docs.google.com/document/d/${requestDoc.id}/edit`,
    organizationMode,
  };
}

export async function listDriveBookingOverview(token: string): Promise<DriveWorkspaceOverview | null> {
  const rootFolder = await findChildItem(token, ROOT_FOLDER_NAME, 'root', FOLDER_MIME);
  if (!rootFolder) return null;

  const folderParams = new URLSearchParams({
    q: `'${escapeDriveQueryValue(rootFolder.id)}' in parents and mimeType = '${FOLDER_MIME}' and trashed = false`,
    fields: 'files(id, name, mimeType, webViewLink)',
    orderBy: 'name desc',
    pageSize: '24',
  });

  const subFoldersData = await driveJsonFetch<{ files: DriveFileItem[] }>(
    `${DRIVE_API}/files?${folderParams.toString()}`,
    token
  );

  const months: DriveMonthOverview[] = [];

  for (const monthFolder of subFoldersData.files || []) {
    const childrenParams = new URLSearchParams({
      q: `'${escapeDriveQueryValue(monthFolder.id)}' in parents and trashed = false`,
      fields: 'files(id, name, mimeType, webViewLink)',
      pageSize: '100',
    });

    const childrenData = await driveJsonFetch<{ files: DriveFileItem[] }>(
      `${DRIVE_API}/files?${childrenParams.toString()}`,
      token
    );

    const files = childrenData.files || [];
    const spreadsheet = files.find((f) => f.mimeType === SPREADSHEET_MIME) || null;
    const documentCount = files.filter((f) => f.mimeType === DOC_MIME).length;

    months.push({
      monthFolderId: monthFolder.id,
      monthFolderName: monthFolder.name,
      monthFolderUrl:
        monthFolder.webViewLink || `https://drive.google.com/drive/folders/${monthFolder.id}`,
      spreadsheet: spreadsheet
        ? {
            id: spreadsheet.id,
            name: spreadsheet.name,
            url:
              spreadsheet.webViewLink ||
              `https://docs.google.com/spreadsheets/d/${spreadsheet.id}/edit`,
          }
        : null,
      documentCount,
    });
  }

  return {
    rootFolderId: rootFolder.id,
    rootFolderUrl: rootFolder.webViewLink || `https://drive.google.com/drive/folders/${rootFolder.id}`,
    months,
  };
}
