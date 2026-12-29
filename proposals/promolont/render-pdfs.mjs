import { PDFDocument, StandardFonts, rgb } from "../../cbss-proposal/node_modules/pdf-lib/cjs/index.js";
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";

const navy = rgb(0.08, 0.12, 0.18);
const accent = rgb(0.12, 0.31, 0.47);
const ink = rgb(0.12, 0.12, 0.12);
const muted = rgb(0.35, 0.38, 0.42);
const green = rgb(0.05, 0.42, 0.22);
const paper = rgb(0.96, 0.97, 0.98);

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

async function clientPdf() {
  const pdf = await PDFDocument.create();
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const margin = 52;
  const width = 612 - margin * 2;

  const footer = (page, n, total) => {
    page.drawRectangle({ x: 0, y: 0, width: 612, height: 34, color: navy });
    page.drawText("CBGC LLC DBA CBShippingSolutions", { x: margin, y: 14, size: 8, font, color: rgb(0.85, 0.88, 0.92) });
    const label = n + "  /  " + total;
    page.drawText(label, { x: 612 - margin - font.widthOfTextAtSize(label, 8), y: 14, size: 8, font, color: rgb(0.85, 0.88, 0.92) });
  };
  const header = (page, section) => {
    page.drawRectangle({ x: 0, y: 742, width: 612, height: 50, color: navy });
    page.drawText("CB SHIPPING SOLUTIONS", { x: margin, y: 762, size: 11, font: bold, color: rgb(1, 1, 1) });
    page.drawText(section, { x: margin, y: 748, size: 8, font, color: rgb(0.78, 0.84, 0.9) });
  };

  // Cover
  const cover = pdf.addPage([612, 792]);
  cover.drawRectangle({ x: 0, y: 0, width: 612, height: 792, color: navy });
  cover.drawRectangle({ x: 0, y: 0, width: 10, height: 792, color: rgb(0.75, 0.62, 0.28) });
  cover.drawText("CB SHIPPING SOLUTIONS", { x: 56, y: 640, size: 14, font: bold, color: rgb(0.85, 0.78, 0.55) });
  cover.drawText("CBGC LLC DBA CBShippingSolutions", { x: 56, y: 620, size: 10, font, color: rgb(0.8, 0.85, 0.9) });
  cover.drawText("CONTAINER PROPOSAL", { x: 56, y: 540, size: 26, font: bold, color: rgb(1, 1, 1) });
  cover.drawText("Promolont International Inc.", { x: 56, y: 500, size: 14, font, color: rgb(0.92, 0.94, 0.96) });
  cover.drawText("Prepared for John Stawicki, President/Owner", { x: 56, y: 480, size: 11, font, color: rgb(0.8, 0.85, 0.9) });
  cover.drawText("29 December 2026", { x: 56, y: 450, size: 11, font, color: rgb(0.8, 0.85, 0.9) });
  cover.drawText("One-trip containers and office units", { x: 56, y: 400, size: 12, font, color: rgb(1, 1, 1) });
  cover.drawText("Delivered to PortMiami", { x: 56, y: 382, size: 12, font, color: rgb(1, 1, 1) });
  cover.drawText("$2,687,660.00", { x: 56, y: 330, size: 22, font: bold, color: rgb(0.85, 0.78, 0.55) });
  cover.drawText("Weekday delivery to PortMiami included", { x: 56, y: 308, size: 10, font, color: rgb(0.8, 0.85, 0.9) });
  cover.drawText("Christopher Banks, President/Owner", { x: 56, y: 80, size: 11, font, color: rgb(1, 1, 1) });
  cover.drawText("christopher@cbshippingsolutions.app", { x: 56, y: 64, size: 10, font, color: rgb(0.8, 0.85, 0.9) });

  const pages = [];
  const add = (section) => {
    const page = pdf.addPage([612, 792]);
    header(page, section);
    pages.push(page);
    return { page, y: 716 };
  };
  const write = (state, text, size = 10, useBold = false, color = ink) => {
    const f = useBold ? bold : font;
    for (const line of wrap(text, f, size, width)) {
      state.page.drawText(line, { x: margin, y: state.y, size, font: f, color });
      state.y -= size + 4;
    }
    state.y -= 6;
  };

  let s = add("SCOPE");
  write(s, "John,", 11, true);
  write(s, "This proposal covers the one-trip containers and the office units for your Bahamas project. Each container is painted and decaled, fitted with GPS, inspected, and delivered on a weekday to PortMiami for your overseas carrier.");
  write(s, "Ocean freight to the Bahamas, Bahamas duty, and placement on the island are not included.");
  s.y -= 8;
  write(s, "What you are ordering", 12, true, accent);
  write(s, "400 one-trip 40 ft high cube containers. Painted, decaled, and fitted with GPS.");
  write(s, "10 one-trip 20 ft containers. Painted, decaled, and fitted with GPS.");
  write(s, "3 office units built on one-trip 40 ft high cube containers. Painted and decaled, with GPS, spray foam, HVAC, electrical and LED lighting, secure doors, barred windows, inside and outside cameras, and wireless lighting and AC controls.");
  write(s, "Every unit is one-trip. Each container is inspected before delivery.");

  s = add("PRICING");
  write(s, "Pricing", 12, true, accent);
  const rows = [
    ["Item", "Qty", "Each", "Total"],
    ["40 ft high cube one-trip", "400", "$6,275.00", "$2,510,000.00"],
    ["20 ft one-trip", "10", "$5,625.00", "$56,250.00"],
    ["Office unit, 40 ft high cube", "3", "$40,470.00", "$121,410.00"],
  ];
  const cols = [margin, 300, 360, 470];
  for (let i = 0; i < rows.length; i++) {
    if (i === 0) s.page.drawRectangle({ x: margin - 6, y: s.y - 4, width: width + 12, height: 18, color: paper });
    const f = i === 0 ? bold : font;
    rows[i].forEach((cell, c) => {
      s.page.drawText(cell, { x: cols[c], y: s.y, size: 9, font: f, color: ink });
    });
    s.y -= 18;
  }
  s.y -= 8;
  s.page.drawText("Total", { x: margin, y: s.y, size: 12, font: bold, color: green });
  const total = "$2,687,660.00";
  s.page.drawText(total, { x: 612 - margin - bold.widthOfTextAtSize(total, 12), y: s.y, size: 12, font: bold, color: green });
  s.y -= 22;
  write(s, "Weekday delivery to PortMiami is included in these prices. Paint, decals, GPS, and inspection are included.");
  write(s, "This price is good for 30 days from 29 December 2026.");

  s = add("TERMS");
  write(s, "Payment", 12, true, accent);
  write(s, "Payment in full is due before the containers are released. We accept wire, ACH, e-check, money order, cashier's check, and cash. Back office will send the payment details.");
  write(s, "Delivery", 12, true, accent);
  write(s, "Weekday delivery to PortMiami is included. The site handoff is PortMiami, for your overseas carrier. Ocean freight, Bahamas duty, and delivery on the island are not included.");
  write(s, "Price term", 12, true, accent);
  write(s, "This price is good for 30 days from the date of this proposal.");

  s = add("WARRANTY");
  write(s, "Warranty", 12, true, accent);
  write(s, "Every container in this proposal is one-trip. Each one carries a 10-year structural and 10-year no-leak warranty, plus the manufacturer warranty.");
  write(s, "Every container is inspected before delivery. If a repair is ever needed under the warranty, we send a welder for a proper repair, within reason, rather than a fiberglass patch.");

  s = add("SIGNATURE");
  write(s, "Acceptance", 12, true, accent);
  write(s, "Reply to confirm the receiving port and the island, and we will lock the order.");
  s.y -= 10;
  write(s, "Christopher Banks", 12, true);
  write(s, "President/Owner");
  write(s, "CBGC LLC DBA CBShippingSolutions");
  write(s, "christopher@cbshippingsolutions.app");
  write(s, "(870) 323-2593");
  s.y -= 24;
  write(s, "Signature: ________________________________");
  write(s, "Christopher Banks, President/Owner");
  write(s, "Date: ____________________");
  s.y -= 16;
  write(s, "Accepted for Promolont International Inc.", 11, true);
  s.y -= 16;
  write(s, "Signature: ________________________________");
  write(s, "John Stawicki, President/Owner");
  write(s, "Date: ____________________");

  const totalPages = pdf.getPageCount();
  pages.forEach((page, i) => footer(page, i + 2, totalPages));
  return pdf.save();
}

async function textPdf(title, paragraphs) {
  const pdf = await PDFDocument.create();
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  let page = pdf.addPage([612, 792]);
  let y = 740;
  const margin = 48;
  const width = 516;
  const newPage = () => {
    page = pdf.addPage([612, 792]);
    y = 740;
  };
  page.drawText(title, { x: margin, y, size: 13, font: bold, color: accent });
  y -= 24;
  for (const para of paragraphs) {
    const lines = wrap(para, font, 9, width);
    for (const line of lines) {
      if (y < 48) newPage();
      page.drawText(line, { x: margin, y, size: 9, font, color: ink });
      y -= 12;
    }
    y -= 8;
  }
  return pdf.save();
}

function paragraphsFrom(md) {
  return md.split(/\n+/).map((line) => line.replace(/^#+\s*/, "").replace(/\|/g, " ").replace(/\s+/g, " ").trim()).filter(Boolean);
}

const client = await clientPdf();
const comparison = await textPdf("PROMOLONT COMPARISON  |  internal", paragraphsFrom(readFileSync(new URL("./comparison.md", import.meta.url), "utf8")));
const risks = await textPdf("PROMOLONT RISKS AND TERMS  |  internal", paragraphsFrom(readFileSync(new URL("./risks-and-terms.md", import.meta.url), "utf8")));
const amendment = await textPdf("PROMOLONT REPLACEMENT AGREEMENT  |  draft", paragraphsFrom(readFileSync(new URL("./amendment.md", import.meta.url), "utf8")));

const dir = new URL(".", import.meta.url);
mkdirSync("/opt/cursor/artifacts", { recursive: true });
const files = [
  ["promolont-proposal.pdf", client],
  ["promolont-comparison.pdf", comparison],
  ["promolont-risks-and-terms.pdf", risks],
  ["promolont-amendment.pdf", amendment],
];
for (const [name, bytes] of files) {
  writeFileSync(new URL(name, dir), bytes);
  writeFileSync("/opt/cursor/artifacts/" + name, bytes);
}
writeFileSync("/opt/cursor/artifacts/promolont-comparison.md", readFileSync(new URL("./comparison.md", import.meta.url)));
console.log("wrote pdfs", pdfPageHint(client));

function pdfPageHint(bytes) {
  return bytes.length;
}
