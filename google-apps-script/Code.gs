/**
 * TBS Faculty of Computing lead capture backend.
 * Setup:
 * 1. Create a dedicated Google Spreadsheet for enquiries.
 * 2. Open Extensions > Apps Script and paste this file.
 * 3. Set Script Properties: SPREADSHEET_ID and ALLOWED_ORIGIN.
 * 4. Run setup once as the spreadsheet owner.
 * 5. Deploy as Web app: Execute as Me; access Anyone.
 *
 * Do not store passwords, NIC numbers, payment details or sensitive records here.
 */
const SHEET_NAME = "Computing_Enquiries";
const HEADERS = [
  "LeadID", "SubmittedAt", "FullName", "Phone", "Email", "Programme",
  "Background", "ContactMethod", "Consent", "Source", "PageURL",
  "LeadStatus", "AssignedTo", "FollowUpDate", "Notes"
];

function setup() {
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty("SPREADSHEET_ID")) {
    throw new Error("Set SPREADSHEET_ID in Project Settings > Script Properties first.");
  }
  const ss = SpreadsheetApp.openById(props.getProperty("SPREADSHEET_ID"));
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.getRange("B:B").setNumberFormat("yyyy-mm-dd hh:mm:ss");
    sheet.autoResizeColumns(1, HEADERS.length);
  }
  return "Setup complete";
}

function doGet() {
  return HtmlService.createHtmlOutput("TBS Computing enquiry endpoint is active.");
}

function doPost(e) {
  const token = safeText_(e && e.parameter ? e.parameter.submissionToken : "", 100);
  const origin = PropertiesService.getScriptProperties().getProperty("ALLOWED_ORIGIN") || "https://tbs.lk";
  try {
    const p = (e && e.parameter) ? e.parameter : {};
    // Honeypot: silently accept bots without storing their data.
    if (safeText_(p.website, 200)) return response_(true, "Received", token, origin);

    const fullName = safeText_(p.fullName, 100);
    const phone = safeText_(p.phone, 20);
    const email = safeText_(p.email, 150).toLowerCase();
    const programme = safeText_(p.programme, 120);
    const background = safeText_(p.background, 80);
    const contactMethod = safeText_(p.contactMethod, 30);
    const consent = p.consent === "yes";
    const source = safeText_(p.source, 100);
    const pageUrl = safeText_(p.pageUrl, 500);

    if (fullName.length < 2) throw new Error("Please enter your full name.");
    if (!/^[+0-9()\-\s]{7,20}$/.test(phone)) throw new Error("Please enter a valid phone number.");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Please enter a valid email address.");
    if (!programme) throw new Error("Please select a programme.");
    if (!consent) throw new Error("Please provide consent before submitting.");

    // Simple per-phone cooldown. This is an abuse-reduction measure, not a full WAF.
    const digest = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, phone.replace(/\D/g, ""));
    const key = "lead_" + Utilities.base64EncodeWebSafe(digest).slice(0, 32);
    const cache = CacheService.getScriptCache();
    if (cache.get(key)) throw new Error("An enquiry from this number was recently received. Please wait before submitting again.");
    cache.put(key, "1", 60);

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const id = "TBS-CMP-" + Utilities.getUuid().slice(0, 8).toUpperCase();
      const ss = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty("SPREADSHEET_ID"));
      const sheet = ss.getSheetByName(SHEET_NAME);
      if (!sheet) throw new Error("Enquiry sheet is not configured. Please contact TBS.");
      sheet.appendRow([
        id, new Date(), fullName, phone, email, programme, background,
        contactMethod, "Yes", source, pageUrl, "New", "", "", ""
      ]);
    } finally {
      lock.releaseLock();
    }
    return response_(true, "Your enquiry has been received.", token, origin);
  } catch (err) {
    return response_(false, err && err.message ? err.message : "Unable to submit enquiry.", token, origin);
  }
}

function safeText_(value, max) {
  return String(value == null ? "" : value)
    .replace(/[<>]/g, "")
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .trim()
    .slice(0, max);
}

function response_(ok, message, token, origin) {
  const safeOrigin = /^https:\/\/([a-z0-9-]+\.)?tbs\.lk$/i.test(origin) ? origin : "https://tbs.lk";
  const payload = JSON.stringify({
    type: "TBS_LEAD_RESULT",
    ok: Boolean(ok),
    message: String(message || ""),
    token: String(token || "")
  }).replace(/</g, "\\u003c");
  const html = '<!doctype html><html><head><meta charset="utf-8"></head><body><script>' +
    'window.top.postMessage(' + payload + ',' + JSON.stringify(safeOrigin) + ');' +
    '</script></body></html>';
  return HtmlService.createHtmlOutput(html)
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}