import { PDFDocument, StandardFonts, rgb } from "../../cbss-proposal/node_modules/pdf-lib/cjs/index.js";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const navy = rgb(0.043, 0.122, 0.227);
const gold = rgb(0.788, 0.635, 0.153);
const cream = rgb(0.969, 0.957, 0.925);
const ink = rgb(0.07, 0.07, 0.07);
const muted = rgb(0.36, 0.40, 0.44);
const white = rgb(1, 1, 1);

const BANK = {
  recipient: "CBGC LLC",
  address: "1412 Lockwood Drive",
  cityZip: "Corning, AR 72422-3008",
  phone: "(870) 323-2593",
  ein: "99-2031187",
  accountType: "Checking",
  bank: "Lead Bank",
  bankStreet: "1801 Main Street",
  bankCity: "Kansas City, MO 64108",
  routing: "101019644",
  account: "212719485341",
  swift: "REVOUS31",
  intermediary: "CHASGB2L",
  swiftBank: "Revolut Technologies Inc, 107 Greenwich Street, Floor 20, New York, NY 10006",
  wireFee: 10,
};

function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function wrap(text, font, size, width) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    const next = line ? line + " " + word : word;
    if (font.widthOfTextAtSize(next, size) > width && line) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

async function load(pdf) {
  const font = await pdf.embedFont(StandardFonts.TimesRoman);
  const bold = await pdf.embedFont(StandardFonts.TimesRomanBold);
  const sans = await pdf.embedFont(StandardFonts.Helvetica);
  const sansBold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const logoBytes = readFileSync(new URL("../../docs/brand/lockup.png", import.meta.url));
  const logo = await pdf.embedPng(logoBytes);
  return { font, bold, sans, sansBold, logo };
}

function letterhead(page, fonts, subtitle) {
  page.drawRectangle({ x: 0, y: 742, width: 612, height: 50, color: navy });
  const logoW = 168;
  const logoH = logoW * (fonts.logo.height / fonts.logo.width);
  page.drawImage(fonts.logo, { x: 36, y: 748, width: logoW, height: Math.min(logoH, 38) });
  page.drawText("CBGC LLC DBA CBShippingSolutions", { x: 220, y: 768, size: 9, font: fonts.sans, color: white });
  page.drawText("1412 Lockwood Drive, Corning, AR 72422", { x: 220, y: 754, size: 8, font: fonts.sans, color: rgb(0.85, 0.88, 0.92) });
  page.drawRectangle({ x: 0, y: 736, width: 612, height: 6, color: gold });
  page.drawText(subtitle, { x: 36, y: 716, size: 9, font: fonts.sans, color: muted });
}

function footer(page, fonts, label) {
  page.drawRectangle({ x: 0, y: 0, width: 612, height: 32, color: navy });
  page.drawText("CB Shipping Solutions  |  cbshippingsolutions.app", { x: 36, y: 13, size: 8, font: fonts.sans, color: white });
  page.drawText(label, { x: 400, y: 13, size: 8, font: fonts.sans, color: gold });
}

async function letterPdf() {
  const pdf = await PDFDocument.create();
  const fonts = await load(pdf);
  const page = pdf.addPage([612, 792]);
  letterhead(page, fonts, "Contract confirmation  |  30 December 2026");
  let y = 688;
  const write = (text, size = 11, useBold = false) => {
    const f = useBold ? fonts.bold : fonts.font;
    for (const line of wrap(text, f, size, 520)) {
      page.drawText(line, { x: 46, y, size, font: f, color: ink });
      y -= size + 5;
    }
    y -= 8;
  };
  page.drawText("John Stawicki", { x: 46, y, size: 12, font: fonts.bold, color: navy });
  y -= 16;
  page.drawText("President/Owner, Promolont International Inc.", { x: 46, y, size: 11, font: fonts.font, color: ink });
  y -= 28;
  write("Dear John,");
  write("Thank you for your patience. I know this order has asked a lot of you, and I appreciate you staying with it.");
  write("I am honoring the contract we signed on June 18, 2025, at the same price of $2,826,478.68. That price stays exactly as we signed it.");
  write("As added value, and at no extra cost to you, I am upgrading the containers to one-trip units, painted and decaled. You get the better units, and the signed price does not change.");
  write("The order is still 400 forty-foot high cube containers, 10 twenty-foot containers, and 3 office units, with the contingency and delivery in the signed contract.");
  write("The next step is to arrange payment on the enclosed invoice, and then we will set the delivery schedule together.");
  y -= 4;
  write("With thanks,");
  y -= 4;
  page.drawText("Christopher Banks", { x: 46, y, size: 13, font: fonts.bold, color: navy });
  y -= 16;
  page.drawText("President/Owner", { x: 46, y, size: 11, font: fonts.font, color: ink });
  y -= 14;
  page.drawText("CB Shipping Solutions", { x: 46, y, size: 11, font: fonts.font, color: ink });
  y -= 14;
  page.drawText("(870) 682-3867", { x: 46, y, size: 11, font: fonts.font, color: ink });
  y -= 14;
  page.drawText("christopher@cbshippingsolutions.app", { x: 46, y, size: 11, font: fonts.font, color: ink });
  footer(page, fonts, "For review");
  return pdf.save();
}

async function invoicePdf() {
  const pdf = await PDFDocument.create();
  const fonts = await load(pdf);
  const page = pdf.addPage([612, 792]);
  letterhead(page, fonts, "Invoice CBSS-PROMO-2025-001  |  Contract dated June 18, 2025");
  page.drawText("INVOICE", { x: 46, y: 688, size: 20, font: fonts.sansBold, color: navy });
  page.drawText("Payee: CBGC LLC DBA CBShippingSolutions", { x: 46, y: 670, size: 10, font: fonts.sans, color: ink });
  page.drawText("Bill to: Promolont International Inc.", { x: 46, y: 654, size: 10, font: fonts.sans, color: ink });
  page.drawText("John Stawicki, President/Owner", { x: 46, y: 640, size: 10, font: fonts.sans, color: ink });
  page.drawText("Invoice: CBSS-PROMO-2025-001", { x: 330, y: 670, size: 9, font: fonts.sansBold, color: navy });
  page.drawText("Contract dated June 18, 2025", { x: 330, y: 656, size: 9, font: fonts.sans, color: ink });
  page.drawText("Due: 100% upfront, per the signed contract", { x: 330, y: 642, size: 9, font: fonts.sansBold, color: navy });

  const rows = [
    ["Description", "Qty", "Unit", "Amount"],
    ["40 ft high cube, upgraded to one-trip, painted and decaled; with inspection, repair, brand paint, logo, GPS and CSC re-certification per contract", "400", "$5,103.07", "$2,041,228.00"],
    ["Modified office unit built from a new container", "3", "$35,010.64", "$105,031.93"],
    ["20 ft, upgraded to one-trip, painted and decaled; with inspection, repair, brand paint, logo, GPS and CSC re-certification per contract", "10", "$3,000.00", "$30,000.00"],
  ];
  let y = 612;
  page.drawRectangle({ x: 36, y: y - 6, width: 540, height: 22, color: navy });
  page.drawText("DESCRIPTION", { x: 44, y, size: 8, font: fonts.sansBold, color: white });
  page.drawText("QTY", { x: 348, y, size: 8, font: fonts.sansBold, color: white });
  page.drawText("UNIT", { x: 400, y, size: 8, font: fonts.sansBold, color: white });
  page.drawText("AMOUNT", { x: 500, y, size: 8, font: fonts.sansBold, color: white });
  y -= 22;
  for (let i = 1; i < rows.length; i++) {
    const [desc, qty, unit, amount] = rows[i];
    const lines = wrap(desc, fonts.sans, 8, 292);
    const rowH = lines.length * 12 + 14;
    if (i % 2 === 0) page.drawRectangle({ x: 36, y: y - rowH + 8, width: 540, height: rowH, color: cream });
    lines.forEach((line, idx) => page.drawText(line, { x: 44, y: y - 4 - idx * 12, size: 8, font: fonts.sans, color: ink }));
    page.drawText(qty, { x: 348, y: y - 4, size: 8, font: fonts.sans, color: ink });
    page.drawText(unit, { x: 392, y: y - 4, size: 8, font: fonts.sans, color: ink });
    page.drawText(amount, { x: 488, y: y - 4, size: 8, font: fonts.sansBold, color: ink });
    y -= rowH;
  }
  y -= 8;
  page.drawText("Subtotal", { x: 360, y, size: 9, font: fonts.sans, color: ink });
  page.drawText("$2,176,259.93", { x: 490, y, size: 9, font: fonts.sans, color: ink });
  y -= 16;
  page.drawText("Contingency, 10%", { x: 360, y, size: 9, font: fonts.sans, color: ink });
  page.drawText("$217,625.99", { x: 490, y, size: 9, font: fonts.sans, color: ink });
  y -= 16;
  page.drawText("Delivery", { x: 360, y, size: 9, font: fonts.sans, color: ink });
  page.drawText("$432,592.76", { x: 490, y, size: 9, font: fonts.sans, color: ink });
  y -= 22;
  page.drawRectangle({ x: 340, y: y - 8, width: 236, height: 26, color: navy });
  page.drawText("TOTAL DUE", { x: 350, y, size: 10, font: fonts.sansBold, color: gold });
  page.drawText("$2,826,478.68", { x: 470, y, size: 10, font: fonts.sansBold, color: white });
  footer(page, fonts, "CBSS-PROMO-2025-001  |  Page 1 of 2");

  const pay = pdf.addPage([612, 792]);
  letterhead(pay, fonts, "How to pay  |  USD only");
  pay.drawText("How to Pay", { x: 46, y: 688, size: 16, font: fonts.sansBold, color: navy });
  pay.drawText("Amount due: $2,826,478.68 USD. Due 100% upfront, per the signed contract.", { x: 46, y: 668, size: 10, font: fonts.sans, color: ink });
  pay.drawText("Payment memo: CBSS-PROMO-2025-001", { x: 46, y: 652, size: 10, font: fonts.sansBold, color: navy });
  pay.drawRectangle({ x: 36, y: 612, width: 540, height: 18, color: gold });
  pay.drawText("ACH / E-CHECK  |  PREFERRED", { x: 46, y: 617, size: 8, font: fonts.sansBold, color: navy });
  pay.drawRectangle({ x: 36, y: 476, width: 540, height: 136, color: navy });
  const ach = [
    ["Recipient", BANK.recipient],
    ["Address", BANK.address + ", " + BANK.cityZip],
    ["Phone / EIN", BANK.phone + "  |  " + BANK.ein],
    ["Bank", BANK.bank + ", " + BANK.bankStreet + ", " + BANK.bankCity],
    ["Routing", BANK.routing],
    ["Account", BANK.account + "  |  " + BANK.accountType],
    ["Amount", "$2,826,478.68 USD"],
  ];
  let ay = 594;
  for (const [label, value] of ach) {
    pay.drawText(label, { x: 48, y: ay, size: 8, font: fonts.sansBold, color: gold });
    pay.drawText(value, { x: 140, y: ay, size: 8, font: fonts.sans, color: white });
    ay -= 18;
  }
  pay.drawRectangle({ x: 36, y: 352, width: 540, height: 108, color: navy });
  pay.drawText("DOMESTIC WIRE", { x: 48, y: 440, size: 9, font: fonts.sansBold, color: gold });
  pay.drawText("Same recipient, address, bank, account, and routing as above.", { x: 48, y: 422, size: 8, font: fonts.sans, color: white });
  pay.drawText("Wire routing number: " + BANK.routing, { x: 48, y: 406, size: 8, font: fonts.sans, color: white });
  pay.drawText("A $" + BANK.wireFee + " incoming wire fee is deducted. Wire " + money(2826478.68 + BANK.wireFee) + " to net $2,826,478.68.", { x: 48, y: 390, size: 8, font: fonts.sans, color: white });
  pay.drawText("Payment memo: CBSS-PROMO-2025-001", { x: 48, y: 374, size: 8, font: fonts.sansBold, color: gold });
  pay.drawRectangle({ x: 36, y: 214, width: 540, height: 124, color: cream });
  pay.drawText("INTERNATIONAL SWIFT", { x: 48, y: 318, size: 9, font: fonts.sansBold, color: navy });
  pay.drawText("Recipient: " + BANK.recipient + "  |  " + BANK.address + ", " + BANK.cityZip, { x: 48, y: 300, size: 8, font: fonts.sans, color: ink });
  pay.drawText("Account: " + BANK.account + "  |  Wire routing: " + BANK.routing, { x: 48, y: 286, size: 8, font: fonts.sans, color: ink });
  pay.drawText("SWIFT / BIC: " + BANK.swift + "  |  Intermediary BIC: " + BANK.intermediary, { x: 48, y: 272, size: 8, font: fonts.sans, color: ink });
  for (const part of wrap("Bank: " + BANK.swiftBank, fonts.sans, 8, 510)) {
    pay.drawText(part, { x: 48, y: 258, size: 8, font: fonts.sans, color: ink });
  }
  pay.drawText("Payment memo: CBSS-PROMO-2025-001", { x: 48, y: 240, size: 8, font: fonts.sansBold, color: navy });
  pay.drawText("Checks: payable to CBGC LLC, mail to 1412 Lockwood Drive, Corning, AR 72422.", { x: 46, y: 184, size: 9, font: fonts.sans, color: ink });
  pay.drawText("After payment, email remittance confirmation so delivery can be scheduled.", { x: 46, y: 168, size: 9, font: fonts.sans, color: ink });
  footer(pay, fonts, "CBSS-PROMO-2025-001  |  Page 2 of 2");
  return pdf.save();
}

const letter = await letterPdf();
const invoice = await invoicePdf();
mkdirSync("/opt/cursor/artifacts", { recursive: true });
const dir = new URL(".", import.meta.url);
writeFileSync(new URL("promolont-letter.pdf", dir), letter);
writeFileSync(new URL("promolont-invoice.pdf", dir), invoice);
writeFileSync("/opt/cursor/artifacts/promolont-letter.pdf", letter);
writeFileSync("/opt/cursor/artifacts/promolont-invoice.pdf", invoice);
console.log("letter", letter.length, "invoice", invoice.length);
