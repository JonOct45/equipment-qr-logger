function getOrCreateLogsSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName('Logs');
  const headers = ['Device ID', 'User', 'Location', 'Status', 'Last Scanned'];
  if (!sheet) {
    sheet = ss.insertSheet('Logs');
    sheet.appendRow(headers);
  } else if (sheet.getLastRow() <= 1) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  }
  return sheet;
}

function doGet(e) {
  // Return rows as JSON when called with ?action=logs
  if (e && e.parameter && e.parameter.action === 'logs') {
    try {
      const sheet = getOrCreateLogsSheet_();
      const lastRow = sheet.getLastRow();
      const rows = [];
      if (lastRow > 1) {
        const startRow = Math.max(2, lastRow - 99);
        const numRows = lastRow - startRow + 1;
        const values = sheet.getRange(startRow, 1, numRows, 5).getValues();
        for (let i = values.length - 1; i >= 0; i--) {
          rows.push({
            deviceId: String(values[i][0]),
            user: values[i][1],
            location: values[i][2],
            status: values[i][3],
            lastScanned: values[i][4]
          });
        }
      }
      return ContentService
        .createTextOutput(JSON.stringify({ status: "Success", rows: rows }))
        .setMimeType(ContentService.MimeType.JSON);
    } catch (err) {
      return ContentService
        .createTextOutput(JSON.stringify({ status: "Error", error: String(err) }))
        .setMimeType(ContentService.MimeType.JSON);
    }
  }

  return HtmlService.createTemplateFromFile('Index')
    .evaluate()
    .setTitle('Equipment QR Logger')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

// Receives POST requests from the external Live QR Scanner web page
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    logScan(data);
    return ContentService
      .createTextOutput(JSON.stringify({ status: "Success" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "Error", error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function logScan(data) {
  const sheet = getOrCreateLogsSheet_();
  const now = new Date();
  const deviceId = String(data.deviceId || '').trim();
  const rowValues = [
    deviceId,
    data.user,
    data.location,
    data.status,
    now
  ];

  // If this Device ID already exists in the sheet, update its row ("Last Scanned"); otherwise append
  const lastRow = sheet.getLastRow();
  if (lastRow > 1 && deviceId) {
    const ids = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
    for (let i = 0; i < ids.length; i++) {
      if (String(ids[i][0]).trim() === deviceId) {
        sheet.getRange(i + 2, 1, 1, 5).setValues([rowValues]);
        return "Success";
      }
    }
  }

  sheet.appendRow(rowValues);
  return "Success";
}
