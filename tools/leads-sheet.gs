/**
 * ScaleItUp BD lead + demo-open logger (Google Apps Script, standalone, owned by faisalbiswas.me).
 * Deployed as web app (Execute as: Me, Who has access: Anyone). Writes to the Leads sheet by ID.
 * The /exec URL goes into SHEET_URL in /track.js.
 */
var SHEET_ID = '1wzAzmu6iGbctKfzAo0lH69PTSK-0hsDawi_NeP-Wcg0';
var NOTIFY_EMAIL = 'faisalbiswas.me@gmail.com';
var HEADERS = {
  Leads: ['Time (Dhaka)', 'Name', 'Business', 'Contact', 'FB/Website', 'Service', 'UTM', 'Referrer', 'Device', 'Status'],
  Activity: ['Time (Dhaka)', 'Event', 'Demo', 'Note', 'Page', 'Referrer', 'Device', 'UTM']
};

function tab(ss, name) {
  var sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(HEADERS[name]);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS[name].length).setFontWeight('bold');
    var def = ss.getSheetByName('Sheet1');
    if (def && def.getLastRow() === 0) ss.deleteSheet(def);
  }
  return sh;
}

function doPost(e) {
  var d = {};
  try { d = JSON.parse(e.postData.contents); } catch (err) { return ContentService.createTextOutput('bad'); }
  var ss = SpreadsheetApp.openById(SHEET_ID);
  var when = Utilities.formatDate(new Date(), 'Asia/Dhaka', 'yyyy-MM-dd HH:mm');
  var clean = function (v) { v = String(v || '').slice(0, 300); return /^[=+\-@]/.test(v) ? "'" + v : v; };

  if (d.type === 'lead') {
    tab(ss, 'Leads').appendRow([when, clean(d.name), clean(d.business), clean(d.contact), clean(d.link), clean(d.service), clean(d.utm), clean(d.referrer), clean(d.device), 'New']);
    MailApp.sendEmail(NOTIFY_EMAIL, 'New demo request: ' + (d.business || d.name), JSON.stringify(d, null, 2));
  } else {
    tab(ss, 'Activity').appendRow([when, clean(d.type), clean(d.demo), clean(d.note), clean(d.page), clean(d.referrer), clean(d.device), clean(d.utm)]);
    if (d.type === 'demo_open' && d.demo && d.demo !== 'demo-hub') {
      MailApp.sendEmail(NOTIFY_EMAIL, 'Demo opened: ' + d.demo + ' (' + d.device + ')', 'Call or WhatsApp them now while it is fresh.\n\n' + JSON.stringify(d, null, 2));
    }
  }
  return ContentService.createTextOutput('ok');
}
