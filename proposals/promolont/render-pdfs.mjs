import { PDFDocument, StandardFonts, rgb } from "../../cbss-proposal/node_modules/pdf-lib/cjs/index.js";
import { writeFileSync, mkdirSync } from "node:fs";

const navy = rgb(0.08, 0.12, 0.18);
const accent = rgb(0.12, 0.31, 0.47);
const ink = rgb(0.12, 0.12, 0.12);
const green = rgb(0.05, 0.42, 0.22);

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

async function makeDoc(title, blocks, footer) {
  const pdf = await PDFDocument.create();
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const pageSize = [612, 792];
  let page = pdf.addPage(pageSize);
  const margin = 48;
  const width = 612 - margin * 2;
  let y = 0;

  const paintHeader = () => {
    page.drawRectangle({ x: 0, y: 704, width: 612, height: 88, color: navy });
    page.drawText("CB SHIPPING SOLUTIONS", { x: margin, y: 752, size: 16, font: bold, color: rgb(1, 1, 1) });
    page.drawText("CBGC LLC DBA CBShippingSolutions", { x: margin, y: 734, size: 9, font, color: rgb(0.8, 0.85, 0.9) });
    page.drawText(title, { x: margin, y: 716, size: 9, font, color: rgb(0.92, 0.94, 0.96) });
  };
  const paintFooter = () => {
    page.drawRectangle({ x: 0, y: 0, width: 612, height: 36, color: navy });
    page.drawText(footer, { x: margin, y: 16, size: 8, font, color: rgb(0.85, 0.88, 0.92) });
  };
  const newPage = () => {
    paintFooter();
    page = pdf.addPage(pageSize);
    paintHeader();
    y = 688;
  };
  const need = (h) => {
    if (y - h < 52) newPage();
  };
  paintHeader();
  y = 688;

  for (const block of blocks) {
    if (block.type === "h") {
      need(28);
      y -= 8;
      page.drawText(block.text, { x: margin, y, size: 12, font: bold, color: accent });
      y -= 18;
    } else if (block.type === "p") {
      const lines = wrap(block.text, font, 10, width);
      for (const line of lines) {
        need(14);
        page.drawText(line, { x: margin, y, size: 10, font, color: ink });
        y -= 13;
      }
      y -= 6;
    } else if (block.type === "b") {
      need(16);
      page.drawText(block.text, { x: margin, y, size: 11, font: bold, color: block.green ? green : ink });
      y -= 16;
    } else if (block.type === "row") {
      need(14);
      page.drawText(block.left, { x: margin, y, size: 9, font, color: ink });
      const right = block.right;
      page.drawText(right, { x: 612 - margin - font.widthOfTextAtSize(right, 9), y, size: 9, font: bold, color: ink });
      y -= 13;
    } else if (block.type === "gap") {
      y -= block.n || 8;
    }
  }
  paintFooter();
  return pdf.save();
}

const client = await makeDoc("Container proposal  |  29 December 2026", [
  { type: "h", text: "PREPARED FOR" },
  { type: "b", text: "Promolont International Inc." },
  { type: "p", text: "John Stawicki, President/Owner" },
  { type: "h", text: "FROM CHRISTOPHER BANKS" },
  { type: "p", text: "John, thank you for the chance to put this job on a current footing. This proposal covers the cargo-worthy containers and the office units for your Bahamas project. The price below is the current price. It replaces the unpaid June 2025 figures." },
  { type: "p", text: "Each cargo-worthy container is inspected before delivery. Weekday delivery to Miami, for your overseas carrier, is included. Ocean freight to the Bahamas, Bahamas duty, and placement on the island are yours to arrange." },
  { type: "h", text: "THE ORDER" },
  { type: "b", text: "400 x 40 ft high cube cargo-worthy" },
  { type: "p", text: "Inspection, brand paint, logo, GPS, and CSC re-certification. Warranty: 5-year structural and 5-year no-leak." },
  { type: "row", left: "$10,658.125 each", right: "$4,263,250.00" },
  { type: "gap", n: 6 },
  { type: "b", text: "10 x 20 ft cargo-worthy" },
  { type: "p", text: "Inspection, brand paint, logo, GPS, and CSC re-certification. Warranty: 5-year structural and 5-year no-leak." },
  { type: "row", left: "$6,700.00 each", right: "$67,000.00" },
  { type: "gap", n: 6 },
  { type: "b", text: "3 office units, one-trip 40 ft high cube" },
  { type: "p", text: "Brand paint, logo, GPS, spray foam, HVAC, electrical and LED lighting, secure doors, barred windows, inside and outside cameras, and wireless lighting and AC controls. Warranty: 10-year structural and 10-year no-leak, plus the manufacturer warranty." },
  { type: "row", left: "$44,150.00 each", right: "$132,450.00" },
  { type: "gap", n: 8 },
  { type: "b", text: "TOTAL", green: true },
  { type: "row", left: "Weekday delivery to Miami included", right: "$4,462,700.00" },
  { type: "h", text: "PAYMENT" },
  { type: "p", text: "Payment in full is due before the containers are released. We accept wire, ACH, e-check, money order, cashier's check, and cash. Back office will send the payment details." },
  { type: "h", text: "PRICE TERM" },
  { type: "p", text: "This price is good for 30 days from the date of this proposal." },
  { type: "h", text: "NEXT STEP" },
  { type: "p", text: "Reply to confirm the office size, the receiving port, and the island, and we will lock the order." },
  { type: "gap", n: 16 },
  { type: "b", text: "Christopher Banks" },
  { type: "p", text: "President/Owner" },
  { type: "p", text: "CBGC LLC DBA CBShippingSolutions" },
  { type: "p", text: "christopher@cbshippingsolutions.app" },
  { type: "p", text: "(870) 323-2593" },
  { type: "gap", n: 18 },
  { type: "p", text: "Signature: ________________________________" },
  { type: "p", text: "Christopher Banks, President/Owner" },
  { type: "p", text: "Date: ____________________" },
], "CBGC LLC DBA CBShippingSolutions  |  Transparent pricing  |  Reliable delivery");

const comparison = await makeDoc("Internal comparison  |  not for the client", [
  { type: "h", text: "PROMOLONT PRICE COMPARISON" },
  { type: "p", text: "Internal. 29 December 2026. Signed contract total $2,826,478.68. Nothing paid. Recommended total $4,462,700.00. Today's estimated cost $3,843,070.00." },
  { type: "p", text: "Contract margin against today's cost: -$1,016,591.32. Recommended margin: $619,630.00." },
  { type: "h", text: "LINES" },
  { type: "p", text: "400 x 40 ft HC cargo-worthy with the listed work. Contract $2,041,228.00. Today's cost $3,678,495.00. Recommended $4,263,250.00. Contract margin -$1,637,267.00. Recommended margin $584,755.00." },
  { type: "p", text: "10 x 20 ft cargo-worthy with the same work. Contract $30,000.00. Today's cost $54,250.00. Recommended $67,000.00. Contract margin -$24,250.00. Recommended margin $12,750.00." },
  { type: "p", text: "3 office units. Contract $105,031.93. Today's cost $110,325.00. Recommended $132,450.00. Contract margin -$5,293.07. Recommended margin $22,125.00." },
  { type: "p", text: "Contract contingency $217,625.99 and contract delivery $432,592.76 are not separate lines in the new price. Haul to Miami is inside the unit cost. Ocean freight is not included." },
  { type: "h", text: "WHAT IS ESTIMATED" },
  { type: "p", text: "Posted wholesale is from the Container Exchange book pulled 29 December 2026. Paint, logo, GPS, CSC survey, repair allowance, office build, and the haul from Savannah and Charleston to Miami are estimates. Sources are in proposals/promolont/comparison.md." },
  { type: "p", text: "Ocean estimate, not in the total: about $1,596,535 Miami to Nassau for 403 forty-foot units and 10 twenty-foot units, using Freight-Calculator rates updated 28 December 2026. A carrier quote is required." },
  { type: "h", text: "SOURCING" },
  { type: "p", text: "Miami posted only 108 of the 40 ft high cube cargo-worthy units. The 400 are costed as Savannah 204 at $1,325, Charleston 135 at $1,325, and Miami 61 at $1,475. The 20 ft units and the one-trip office boxes are Miami posted prices." },
], "INTERNAL  |  Christopher Banks review  |  not sent");

const risks = await makeDoc("Internal risks and terms  |  not for the client", [
  { type: "h", text: "SIGNED CONTRACT RISKS" },
  { type: "p", text: "The price is fixed for one to two years. On today's estimated cost, the unpaid contract total is about $1.02 million under cost." },
  { type: "p", text: "CBShippingSolutions absorbs overruns beyond a 10 percent contingency of $217,625.99. That contingency does not cover the gap to today's cost." },
  { type: "p", text: "Payment was 100 percent at signing. Nothing was received. The order should not be treated as funded." },
  { type: "p", text: "The 20 percent exclusive-supplier discount has no end date. The note that it cut this project by $362,995.01 does not equal 20 percent of the $2,176,259.93 subtotal, which would be $435,251.99." },
  { type: "p", text: "Logistics are vague. The contract names a Bahamas jobsite and the client's overseas transport, and it also has a $432,592.76 delivery line. It does not name the island, the port, or who pays Bahamas duty." },
  { type: "p", text: "The office line does not say 20 ft or 40 ft. Earlier drafts were $3,222,478.68 and $3,189,473.69." },
  { type: "h", text: "CLEAN-UP TERMS" },
  { type: "p", text: "Treat the June 2025 contract as unpaid. Replace it with a 30-day price. Drop the long fixed price, the overrun clause, and the 10 percent contingency. Payment in full is due before release, with no milestones. Miami delivery for the client's carrier is included. Ocean freight and Bahamas charges stay with the client unless added in writing. Drop or rewrite the 20 percent discount. Name the office size, island, and port before anything is sent." },
], "INTERNAL  |  Christopher Banks review  |  not sent");

const amendment = await makeDoc("Draft replacement agreement  |  not signed", [
  { type: "h", text: "DRAFT FOR CHRISTOPHER BANKS" },
  { type: "p", text: "Not sent and not signed. This draft would replace the unpaid agreement signed 18 June 2025 between Promolont International Inc. and CBShippingSolutions." },
  { type: "p", text: "Parties: Promolont International Inc., John Stawicki, President/Owner, and CBGC LLC DBA CBShippingSolutions, Christopher Banks, President/Owner." },
  { type: "p", text: "Goods: 400 cargo-worthy 40 ft high cube containers, 10 cargo-worthy 20 ft containers, and 3 office units built from one-trip 40 ft high cube containers, with the work listed in the proposal." },
  { type: "p", text: "Price: $4,462,700.00. Weekday delivery to Miami for the buyer's overseas carrier is included. Ocean freight, Bahamas duty, and island placement are not included. The price holds for 30 days." },
  { type: "p", text: "Payment in full is due before release. No payment milestones. Wire, ACH, e-check, money order, cashier's check, and cash." },
  { type: "p", text: "Cargo-worthy warranty: 5-year structural and 5-year no-leak. One-trip warranty: 10-year structural and 10-year no-leak, plus manufacturer." },
  { type: "p", text: "No exclusive discount. No overrun absorption. Florida law. AAA arbitration in Miami if both parties keep that clause." },
  { type: "p", text: "Signature lines: John Stawicki, President/Owner. Christopher Banks, President/Owner." },
  { type: "p", text: "Open before use: office size, destination island, receiving port, and whether ocean freight is added." },
], "DRAFT  |  not sent  |  Christopher Banks reviews first");

mkdirSync("/opt/cursor/artifacts", { recursive: true });
const out = "/agent/repos/CBSS-AI/proposals/promolont";
const files = [
  ["promolont-proposal.pdf", client],
  ["promolont-comparison.pdf", comparison],
  ["promolont-risks-and-terms.pdf", risks],
  ["promolont-amendment.pdf", amendment],
];
for (const [name, bytes] of files) {
  writeFileSync(out + "/" + name, bytes);
  writeFileSync("/opt/cursor/artifacts/" + name, bytes);
  console.log(name, bytes.length);
}
writeFileSync("/opt/cursor/artifacts/promolont-comparison.md", await (await import("node:fs/promises")).readFile(out + "/comparison.md"));
