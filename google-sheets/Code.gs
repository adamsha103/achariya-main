/**
 * ACHARIYA website → Google Sheet
 *
 * Every form on the website sends its data here, and each form gets its own tab:
 *   School Enquiries       – Admission Enquiry form, school (home page, Campus Finder popup)
 *   College Enquiries      – Admission Enquiry form, college (Campus Finder popup → Colleges tab)
 *   Contact Page Enquiries – Admission Enquiry form on the Contact page
 *
 * SETUP (one time)
 *   1. Create a new Google Sheet → Extensions → Apps Script → paste this whole file over Code.gs → Save.
 *   2. Project Settings (gear) → Script Properties → Add:
 *        SECRET        = any long random text (the same value goes in Vercel as SHEETS_SECRET)
 *        NOTIFY_EMAIL  = hello@achariya.org   (optional: who gets an email for each new entry; leave out for none)
 *   3. Run the function "setup" once (select it in the toolbar → Run → allow access). It creates the three tabs.
 *   4. Deploy → New deployment → type "Web app" → Execute as: Me → Who has access: Anyone → Deploy.
 *      Copy the Web app URL (ends in /exec).
 *   5. In Vercel → Project → Settings → Environment Variables add:
 *        SHEETS_WEBHOOK_URL = the /exec URL
 *        SHEETS_SECRET      = the same SECRET as step 2
 *      then redeploy the site. (For localhost, put the same two lines in .env.local.)
 *
 * After editing this script later: Deploy → Manage deployments → edit (pencil) → Version: New version → Deploy.
 * The URL stays the same.
 */

// Tab name, then its columns in order. Status is for the team to fill in.
var SHEETS = {
  school: {
    name: "School Enquiries",
    prefix: "SCH",
    columns: [
      ["Timestamp", "timestamp"],
      ["Enquiry ID", "id"],
      ["Student Name", "studentName"],
      ["Parent / Guardian Name", "parentName"],
      ["Phone", "phone"],
      ["Email", "email"],
      ["Region / District", "region"],
      ["Campus", "campus"],
      ["Grade", "grade"],
      ["Message", "message"],
      ["Form Location", "sourcePage"],
      ["Status", "status"],
      ["Gender", "gender"],
      ["Date of Birth", "dob"],
      ["UTM Source", "utmSource"],
      ["UTM Campaign", "utmCampaign"],
    ],
  },
  college: {
    name: "College Enquiries",
    prefix: "COL",
    columns: [
      ["Timestamp", "timestamp"],
      ["Enquiry ID", "id"],
      ["Student Name", "studentName"],
      ["Parent / Guardian Name", "parentName"],
      ["Phone", "phone"],
      ["Email", "email"],
      ["College", "college"],
      ["Programme", "programme"],
      ["Message", "message"],
      ["Form Location", "sourcePage"],
      ["Status", "status"],
      ["Gender", "gender"],
      ["Date of Birth", "dob"],
      ["UTM Source", "utmSource"],
      ["UTM Campaign", "utmCampaign"],
    ],
  },
  contact: {
    name: "Contact Page Enquiries",
    prefix: "CON",
    columns: [
      ["Timestamp", "timestamp"],
      ["Enquiry ID", "id"],
      ["Student Name", "studentName"],
      ["Parent / Guardian Name", "parentName"],
      ["Phone", "phone"],
      ["Email", "email"],
      ["Region / District", "region"],
      ["Campus", "campus"],
      ["Grade", "grade"],
      ["Message", "message"],
      ["Status", "status"],
      ["Gender", "gender"],
      ["Date of Birth", "dob"],
      ["UTM Source", "utmSource"],
      ["UTM Campaign", "utmCampaign"],
    ],
  },
};

var STATUS_CHOICES = ["New", "Contacted", "Follow-up", "Visit Scheduled", "Admitted", "Closed", "Not Interested"];
var MAX_LEN = 2000; // longest text kept per cell

// Run from the editor: creates the tabs, or rewrites the heading row of tabs that already exist (clearing any old
// heading cells past the last column), with bold, frozen, coloured headers and a Status dropdown.
function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(SHEETS).forEach(function (key) {
    var sheet = getSheet_(ss, SHEETS[key]);
    var cols = SHEETS[key].columns;
    var headers = cols.map(function (c) { return c[0]; });
    var extra = sheet.getMaxColumns() - cols.length;
    if (extra > 0) sheet.getRange(1, cols.length + 1, 1, extra).clearContent().setBackground(null).setFontColor(null).setFontWeight(null);
    sheet.getRange(1, 1, 1, cols.length).setValues([headers]).setFontWeight("bold").setFontColor("#ffffff").setBackground("#98141a");
    sheet.getRange(2, 1, sheet.getMaxRows() - 1, sheet.getMaxColumns()).clearDataValidations();
    var p = indexOf_(cols, "phone");
    if (p >= 0) sheet.getRange(1, p + 1, sheet.getMaxRows(), 1).setNumberFormat("@");
    var statusCol = indexOf_(cols, "status") + 1;
    var rule = SpreadsheetApp.newDataValidation().requireValueInList(STATUS_CHOICES, true).setAllowInvalid(true).build();
    sheet.getRange(2, statusCol, sheet.getMaxRows() - 1, 1).setDataValidation(rule);
    sheet.setColumnWidths(1, cols.length, 170);
    sheet.setColumnWidth(indexOf_(cols, "message") + 1, 320);
  });
  // Remove the empty default tab if it is still there
  var blank = ss.getSheetByName("Sheet1");
  if (blank && blank.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(blank);
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var data = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    var secret = PropertiesService.getScriptProperties().getProperty("SECRET");
    if (secret && data.secret !== secret) return json_({ ok: false, error: "unauthorised" });

    var def = SHEETS[data.form];
    if (!def) return json_({ ok: false, error: "unknown form" });

    lock.waitLock(20000);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = getSheet_(ss, def);
    var fields = data.fields || {};
    // Phone: only a valid 10-digit mobile number (starting 6-9) is saved
    {
      var phone = String(fields.phone || "").replace(/\D/g, "");
      if (!/^[6-9]\d{9}$/.test(phone)) return json_({ ok: false, error: "invalid phone" });
      fields.phone = phone;
    }
    // Every field is required except optional/metadata fields
    var missing = def.columns.filter(function (c) {
      return c[1] && !/^(timestamp|id|status|message|sourcePage|gender|dob|utmSource|utmCampaign)$/.test(c[1]) && !String(fields[c[1]] || "").trim();
    });
    if (missing.length) return json_({ ok: false, error: "missing fields" });
    var now = new Date();
    var id = def.prefix + "-" + Utilities.formatDate(now, "Asia/Kolkata", "yyMMdd") + "-" + ("000" + sheet.getLastRow()).slice(-4);
    var values = { timestamp: now, id: id, status: "New" };

    var row = def.columns.map(function (c) {
      var k = c[1];
      if (!k) return "";
      var v = values.hasOwnProperty(k) ? values[k] : fields[k];
      if (v === undefined || v === null) return "";
      if (v instanceof Date) return v;
      v = String(v).slice(0, MAX_LEN);
      // Stop a value like "=HYPERLINK(...)" from running as a formula, and keep the phone number as text (not 9.88E+09)
      if (/^[=+\-@]/.test(v) || k === "phone") v = "'" + v;
      return v;
    });
    sheet.appendRow(row);
    lock.releaseLock();

    notify_(def, row);
    return json_({ ok: true, id: id });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (ignore) {}
  }
}

// A quick check that the web app is live: open the /exec URL in a browser
function doGet() {
  return json_({ ok: true, service: "ACHARIYA forms" });
}

function getSheet_(ss, def) {
  var sheet = ss.getSheetByName(def.name);
  if (!sheet) sheet = ss.insertSheet(def.name);
  if (sheet.getLastRow() === 0) {
    var headers = def.columns.map(function (c) { return c[0]; });
    sheet.getRange(1, 1, 1, headers.length).setValues([headers])
      .setFontWeight("bold").setFontColor("#ffffff").setBackground("#98141a");
    sheet.setFrozenRows(1);
    sheet.getRange("A:A").setNumberFormat("dd-mmm-yyyy hh:mm");
    // Phone column as plain text, so a number is never shown as 9.88E+09
    var p = indexOf_(def.columns, "phone");
    if (p >= 0) sheet.getRange(1, p + 1, sheet.getMaxRows(), 1).setNumberFormat("@");
  }
  return sheet;
}

function notify_(def, row) {
  var to = PropertiesService.getScriptProperties().getProperty("NOTIFY_EMAIL");
  if (!to) return;
  var lines = def.columns.map(function (c, i) { return c[1] && row[i] !== "" ? c[0] + ": " + String(row[i]).replace(/^'/, "") : null; }).filter(Boolean);
  try {
    MailApp.sendEmail(to, "New " + def.name.replace(/s$/, "") + " – " + row[1], lines.join("\n") + "\n\nSheet: " + SpreadsheetApp.getActiveSpreadsheet().getUrl());
  } catch (ignore) {} // the row is already saved; a mail quota error should not fail the form
}

function indexOf_(cols, key) {
  for (var i = 0; i < cols.length; i++) if (cols[i][1] === key) return i;
  return -1;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
