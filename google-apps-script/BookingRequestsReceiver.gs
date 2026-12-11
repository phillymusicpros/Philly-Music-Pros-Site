/**
 * Philly Music Pros — Private Google Drive Booking Receiver (Google Apps Script)
 *
 * Deploy once inside the owner's Google Account (script.google.com):
 * 1. Open script.google.com -> New Project -> Paste this entire file.
 * 2. Click Deploy -> New deployment -> Type: Web app
 *    - Execute as: Me (your Google account)
 *    - Who has access: Anyone
 * 3. Copy the Web App URL and set it as VITE_GOOGLE_SCRIPT_URL in your build/secrets.
 *
 * Every booking form submitted by a visitor on www.phillymusicpros.org will silently:
 * - Find or create the root folder: "Booking Requests"
 * - Find or create the calendar month subfolder inside it (e.g. "2026-12 — December 2026")
 * - Find or create that month's Google Spreadsheet ("Booking Requests — December 2026")
 * - Find or create that month's Google Form ("Booking Request Form — December 2026") linked to that monthly sheet
 * - Submit a real Google Form response so each request lands inside Google Drive as both a Google Form response and a row on that calendar month's spreadsheet.
 */

const ROOT_FOLDER_NAME = 'Booking Requests';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function getOrCreateFolder_(parentFolder, name) {
  const iter = parentFolder.getFoldersByName(name);
  return iter.hasNext() ? iter.next() : parentFolder.createFolder(name);
}

function getOrCreateMonthlySheet_(monthFolder, sheetName) {
  const files = monthFolder.getFilesByName(sheetName);
  while (files.hasNext()) {
    const file = files.next();
    if (file.getMimeType() === MimeType.GOOGLE_SHEETS) {
      return SpreadsheetApp.openById(file.getId());
    }
  }
  const ss = SpreadsheetApp.create(sheetName);
  const ssFile = DriveApp.getFileById(ss.getId());
  monthFolder.addFile(ssFile);
  DriveApp.getRootFolder().removeFile(ssFile);
  return ss;
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents || '{}');
    const submittedDate = data.submittedAtIso ? new Date(data.submittedAtIso) : new Date();
    const year = submittedDate.getFullYear();
    const monthIdx = submittedDate.getMonth();
    const mm = String(monthIdx + 1).padStart(2, '0');
    const monthTitle = MONTH_NAMES[monthIdx] + ' ' + year;
    const monthFolderName = year + '-' + mm + ' — ' + monthTitle;

    // 1. Root "Booking Requests" folder -> Monthly subfolder
    const rootFolder = getOrCreateFolder_(DriveApp.getRootFolder(), ROOT_FOLDER_NAME);
    const monthFolder = getOrCreateFolder_(rootFolder, monthFolderName);

    // 2. Monthly Google Spreadsheet (one per calendar month)
    const sheetName = 'Booking Requests — ' + monthTitle;
    const ss = getOrCreateMonthlySheet_(monthFolder, sheetName);

    // 3. Monthly Google Form linked to that monthly spreadsheet
    const formName = 'Booking Request Form — ' + monthTitle;
    let form;
    const existingForms = monthFolder.getFilesByName(formName);
    if (existingForms.hasNext()) {
      form = FormApp.openById(existingForms.next().getId());
    } else {
      form = FormApp.create(formName);
      form.setDescription('Client musician requests received during ' + monthTitle + ' for Philly Music Pros.');
      const formFile = DriveApp.getFileById(form.getId());
      monthFolder.addFile(formFile);
      DriveApp.getRootFolder().removeFile(formFile);

      form.addTextItem().setTitle('Reference ID');
      form.addTextItem().setTitle('Client Name');
      form.addTextItem().setTitle('Client Email');
      form.addTextItem().setTitle('Phone');
      form.addTextItem().setTitle('Occasion Type');
      form.addTextItem().setTitle('Event Date');
      form.addTextItem().setTitle('Venue & Region');
      form.addTextItem().setTitle('Ensemble');
      form.addParagraphTextItem().setTitle('Instrumentation / Voice Parts');
      form.addTextItem().setTitle('Duration (Hours)');
      form.addTextItem().setTitle('Estimated Total ($)');
      form.addParagraphTextItem().setTitle('Repertoire & Mixed-Genre Requests');
      form.addParagraphTextItem().setTitle('Additional Comments & Requested Attire');
      form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
    }

    // 4. Populate a genuine Google Form response (automatically writes a row into the linked monthly spreadsheet)
    const response = form.createResponse();
    const items = form.getItems();
    const valuesByTitle = {
      'Reference ID': data.refCode || '',
      'Client Name': data.fullName || '',
      'Client Email': data.email || '',
      'Phone': data.phone || 'Not provided',
      'Occasion Type': data.eventType || '',
      'Event Date': data.eventDate || '',
      'Venue & Region': (data.venueName || 'TBD') + ' (' + (data.regionLabel || '') + ')',
      'Ensemble': data.ensembleLabel || '',
      'Instrumentation / Voice Parts': data.instrumentation || '',
      'Duration (Hours)': String(data.hours || ''),
      'Estimated Total ($)': '$' + String(data.estimatedTotal || 0),
      'Repertoire & Mixed-Genre Requests':
        'Selections: ' + (data.repertoireSelections || 'Open to recommendations') +
        '\nMixed-Genre: ' + (data.requestMixedGenre ? (data.mixedGenreStyles || []).join(', ') : 'Classical only') +
        '\nCustom Song: ' + (data.customSong || 'None'),
      'Additional Comments & Requested Attire':
        'Comments/Attire: ' + (data.additionalComments || 'Standard concert black attire') +
        '\nLogistics Notes: ' + (data.notes || 'None') +
        '\nOutdoors 100+ Guests: ' + (data.outdoorLargeEvent ? 'Yes (Consult set-up/PA)' : 'No'),
    };

    items.forEach(function (item) {
      const val = valuesByTitle[item.getTitle()];
      if (val === undefined) return;
      if (item.getType() === FormApp.ItemType.TEXT) {
        response.withItemResponse(item.asTextItem().createResponse(String(val)));
      } else if (item.getType() === FormApp.ItemType.PARAGRAPH_TEXT) {
        response.withItemResponse(item.asParagraphTextItem().createResponse(String(val)));
      }
    });

    response.submit();

    return ContentService.createTextOutput(JSON.stringify({ ok: true, refCode: data.refCode }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
