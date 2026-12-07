// Generates a minimal placeholder company-profile PDF in /public.
// Replace public/jct-company-profile.pdf with the real profile when ready.
const fs = require("fs");
const path = require("path");

const lines = [
  ["F2", 26, "JCT - Jubail Corporation Trading Co."],
  ["F1", 14, "One Stop For All Your Construction Needs"],
  ["F1", 12, "Either we have it or we can get it for you."],
  ["F1", 12, ""],
  ["F2", 13, "Authorized Divisions"],
  ["F1", 12, "1. Jotun Paints"],
  ["F1", 12, "2. Hempel Coatings"],
  ["F1", 12, "3. Sigma Paints"],
  ["F1", 12, "4. Waterproofing & Construction Chemicals"],
  ["F1", 11, "   Bitumat, Izomaks, Delmon, Sandfix D41, Fevicol, Pattex, WD-40"],
  ["F1", 12, "5. Hardware & Industrial Supplies"],
  ["F1", 12, ""],
  ["F1", 11, "4 Branches - Eastern Province, Kingdom of Saudi Arabia"],
  ["F1", 10, "(Placeholder profile - replace with the official JCT company profile PDF.)"],
];

const esc = (s) => s.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
let y = 760;
let content = "0 0.62 0.557 rg 0 800 612 42 re f\n"; // turquoise header band
content += "0.98 0.8 0.08 rg 0 796 612 4 re f\n0.04 0.04 0.04 rg\n"; // yellow rule
for (const [font, size, text] of lines) {
  content += `BT /${font} ${size} Tf 56 ${y} Td (${esc(text)}) Tj ET\n`;
  y -= size + 14;
}

const objects = [
  "<< /Type /Catalog /Pages 2 0 R >>",
  "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
  "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 842] /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> /Contents 4 0 R >>",
  `<< /Length ${Buffer.byteLength(content)} >>\nstream\n${content}endstream`,
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
];

let pdf = "%PDF-1.4\n";
const offsets = [];
objects.forEach((obj, i) => {
  offsets.push(Buffer.byteLength(pdf));
  pdf += `${i + 1} 0 obj\n${obj}\nendobj\n`;
});
const xref = Buffer.byteLength(pdf);
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
pdf += offsets.map((o) => `${String(o).padStart(10, "0")} 00000 n \n`).join("");
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;

const out = path.join(__dirname, "..", "public", "jct-company-profile.pdf");
fs.writeFileSync(out, pdf);
console.log("Wrote", out);
