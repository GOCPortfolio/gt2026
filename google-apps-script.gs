/**
 * GENNY & TOMMYBOY | #GT2026  -  RSVP + QR check-in
 *
 * Paste this whole file into Extensions > Apps Script of your Google Sheet,
 * then Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
 * After ANY change: Deploy > Manage deployments > pencil > Version: New version > Deploy
 * (this keeps the same /exec link).
 *
 * What it does
 *  - doPost: saves each RSVP as a row in the "RSVPs" sheet (formula-safe, phone keeps leading zero).
 *  - doGet ?c=CODE: the page a guest's QR code opens. Door staff see VALID / ALREADY CHECKED IN /
 *    NOT FOUND / DECLINED, and can tap "Check in" after typing the staff PIN.
 */
var SHEET_NAME = 'RSVPs';
var STAFF_PIN  = 'CHANGE-ME-2026';   // <-- change this before the wedding. Share only with door staff.
var HEADERS = ['Timestamp', 'Name', 'Phone', 'Attending', 'Guests', 'Message', 'Code', 'Checked In', 'Checked In At'];
var CODE_RE = /^[A-Z]{2,6}-[A-HJ-NP-Z2-9]{10}$/;

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) { sh = ss.insertSheet(SHEET_NAME); }
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sh.setFrozenRows(1);
    sh.getRange('C:C').setNumberFormat('@');   // phone as plain text keeps leading zeros
    sh.getRange('G:G').setNumberFormat('@');
  }
  return sh;
}

// stop spreadsheet formula injection: anything starting with = + - @ gets a leading apostrophe-safe space
function clean_(v, max) {
  var s = String(v == null ? '' : v).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max || 200);
  if (/^[=+\-@\t\r]/.test(s)) { s = "'" + s; }
  return s;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (data.website) { return json_({ ok: true }); }          // honeypot
    var name = clean_(data.name, 80);
    if (!name) { return json_({ ok: false, error: 'name required' }); }
    var attending = data.attending === 'No' ? 'No' : 'Yes';
    var guests = attending === 'Yes' ? Math.max(1, Math.min(20, parseInt(data.guests, 10) || 1)) : 0;
    var code = attending === 'Yes' ? String(data.code || '').toUpperCase() : '';
    if (attending === 'Yes' && !CODE_RE.test(code)) { code = 'GT-' + randomCode_(); }

    var sh = getSheet_();
    if (code) {                                                // never store the same code twice
      var codes = sh.getRange(2, 7, Math.max(sh.getLastRow() - 1, 1), 1).getValues();
      for (var i = 0; i < codes.length; i++) { if (codes[i][0] === code) { return json_({ ok: true, duplicate: true }); } }
    }
    var row = sh.getLastRow() + 1;
    sh.getRange(row, 1, 1, 9).setNumberFormat('@');
    sh.getRange(row, 1, 1, 9).setValues([[
      Utilities.formatDate(new Date(), 'Africa/Lagos', 'yyyy-MM-dd HH:mm:ss'),
      name, clean_(data.phone, 25), attending, guests, clean_(data.message, 400), code, '', ''
    ]]);
    return json_({ ok: true, code: code });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (x) { /* ignore */ }
  }
}

function randomCode_() {
  var a = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', s = '';
  for (var i = 0; i < 10; i++) { s += a.charAt(Math.floor(Math.random() * a.length)); }
  return s;
}

function findRow_(code) {
  var sh = getSheet_();
  var n = sh.getLastRow() - 1;
  if (n < 1) { return null; }
  var vals = sh.getRange(2, 1, n, 9).getValues();
  for (var i = 0; i < vals.length; i++) {
    if (String(vals[i][6]).toUpperCase() === code) { return { sheet: sh, row: i + 2, v: vals[i] }; }
  }
  return null;
}

// called by the check-in page button
function checkIn(code, pin) {
  code = String(code || '').toUpperCase();
  if (pin !== STAFF_PIN) { return { ok: false, msg: 'Wrong staff PIN.' }; }
  var lock = LockService.getScriptLock(); lock.waitLock(15000);
  try {
    var f = findRow_(code);
    if (!f) { return { ok: false, msg: 'Code not found.' }; }
    if (f.v[3] !== 'Yes') { return { ok: false, msg: 'This guest declined.' }; }
    if (f.v[7]) { return { ok: false, msg: 'Already checked in at ' + f.v[8] + '.' }; }
    var now = Utilities.formatDate(new Date(), 'Africa/Lagos', 'yyyy-MM-dd HH:mm:ss');
    f.sheet.getRange(f.row, 8, 1, 2).setValues([['Yes', now]]);
    return { ok: true, msg: 'Checked in at ' + now + '. Welcome ' + f.v[1] + '!' };
  } finally { lock.releaseLock(); }
}

function esc_(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function doGet(e) {
  var code = String((e && e.parameter && e.parameter.c) || '').toUpperCase().replace(/[^A-Z0-9-]/g, '');
  if (!code) {
    return ContentService.createTextOutput('GT2026 RSVP endpoint is live.').setMimeType(ContentService.MimeType.TEXT);
  }
  var f = findRow_(code), state, title, detail = '', color;
  if (!f) { state = 'bad'; title = 'NOT FOUND'; detail = 'This code is not on the guest list.'; color = '#b3261e'; }
  else if (f.v[3] !== 'Yes') { state = 'bad'; title = 'DECLINED'; detail = esc_(f.v[1]) + ' replied that they cannot attend.'; color = '#b3261e'; }
  else if (f.v[7]) { state = 'used'; title = 'ALREADY CHECKED IN'; detail = esc_(f.v[1]) + ' checked in at ' + esc_(f.v[8]) + '.'; color = '#b26a00'; }
  else { state = 'ok'; title = 'VALID'; detail = esc_(f.v[1]) + '<br>Admits ' + esc_(f.v[4]) + (Number(f.v[4]) === 1 ? ' guest' : ' guests'); color = '#1c7448'; }

  var form = state === 'ok'
    ? '<input id="pin" type="password" placeholder="Staff PIN" autocomplete="off"><button id="go">Check in</button><p id="out"></p>'
    : '';
  var html = '<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>' +
    'body{margin:0;font-family:Arial,sans-serif;background:#2e0722;color:#fff;text-align:center;padding:24px}' +
    '.card{max-width:420px;margin:30px auto;background:#fff;color:#222;border-radius:14px;padding:28px 20px}' +
    'h1{margin:0 0 8px;color:' + color + ';font-size:28px}p{font-size:18px}code{font-size:16px;letter-spacing:2px}' +
    'input,button{font-size:18px;padding:14px;border-radius:10px;border:1px solid #999;width:100%;box-sizing:border-box;margin-top:12px}' +
    'button{background:#7a1253;color:#fff;border:0;font-weight:bold}</style></head><body><div class="card">' +
    '<h1>' + title + '</h1><p>' + detail + '</p><p><code>' + esc_(code) + '</code></p>' + form + '</div>' +
    (state === 'ok'
      ? '<script>document.getElementById("go").onclick=function(){var b=this;b.disabled=true;' +
        'google.script.run.withSuccessHandler(function(r){var o=document.getElementById("out");o.style.color=r.ok?"#1c7448":"#b3261e";o.textContent=r.msg;b.disabled=false;if(r.ok){b.style.display="none";}})' +
        '.withFailureHandler(function(x){document.getElementById("out").textContent="Error: "+x;b.disabled=false;})' +
        '.checkIn("' + code + '",document.getElementById("pin").value);};</script>'
      : '') + '</body></html>';
  return HtmlService.createHtmlOutput(html).setTitle('GT2026 Check-in').addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
