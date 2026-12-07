/**
 * ScaleItUp BD lead + demo-open logger (Google Apps Script).
 * Setup (2 min): open the Leads sheet > Extensions > Apps Script > paste this > Save >
 * Deploy > New deployment > Web app > Execute as: Me, Who has access: Anyone > Deploy.
 * Copy the /exec URL into SHEET_URL in /track.js.
 */
var NOTIFY_EMAIL = Session.getActiveUser().getEmail(); // emails you on every lead and demo open

function doPost(e) {
  var d = {};
  try { d = JSON.parse(e.postData.contents); } catch (err) { return ContentService.createTextOutput('bad'); }
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var tz = 'Asia/Dhaka';
  var when = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd HH:mm');
  var clean = function (v) { v = String(v || '').slice(0, 300); return /^[=+\-@]/.test(v) ? "'" + v : v; };

  if (d.type === 'lead') {
    ss.getSheetByName('Leads').appendRow([when, clean(d.name), clean(d.business), clean(d.contact), clean(d.link), clean(d.service), clean(d.utm), clean(d.referrer), clean(d.device), 'New']);
    MailApp.sendEmail(NOTIFY_EMAIL, 'New demo request: ' + (d.business || d.name), JSON.stringify(d, null, 2));
  } else {
    ss.getSheetByName('Activity').appendRow([when, clean(d.type), clean(d.demo), clean(d.note), clean(d.page), clean(d.referrer), clean(d.device), clean(d.utm)]);
    if (d.type === 'demo_open' && d.demo && d.demo !== 'demo-hub') {
      MailApp.sendEmail(NOTIFY_EMAIL, 'Demo opened: ' + d.demo + ' (' + d.device + ')', 'Call or WhatsApp them now while it is fresh.\n\n' + JSON.stringify(d, null, 2));
    }
  }
  return ContentService.createTextOutput('ok');
}
