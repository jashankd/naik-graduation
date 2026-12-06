/**
 * RSVP collector for the graduation website.
 * Paste this into Extensions → Apps Script of a Google Sheet, then Deploy → New deployment → Web app
 * (Execute as: Me, Who has access: Anyone). Copy the Web app URL into CONFIG.rsvpEndpoint in index.html.
 */
function doPost(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName('RSVPs');
  if (!sheet) {
    sheet = ss.insertSheet('RSVPs');
    sheet.appendRow(['Submitted at', 'Name', 'Contact number', 'Attending', 'Bringing (guests)', 'Total people']);
    sheet.getRange(1, 1, 1, 6).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  const d = JSON.parse(e.postData.contents || '{}');
  const clean = v => String(v == null ? '' : v).replace(/^[=+\-@]/, "'$&").slice(0, 200);
  sheet.appendRow([
    new Date(),
    clean(d.name),
    "'" + clean(d.phone),           // keep leading + and zeros
    d.attending === 'Yes' ? 'Yes' : 'No',
    Number(d.guests) || 0,
    Number(d.totalPeople) || 0
  ]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return ContentService.createTextOutput('RSVP endpoint is live.');
}
