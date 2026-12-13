// Renders one branded 4:5 feature poster per record in
// src/lib/instagram-feature-series.ts and rewrites the poster lookup module, so
// the fallback caption and the fallback image always come from the same record.
//
// Usage: node scripts/generate-instagram-fallback-posters.mjs
// Requires ImageMagick (`convert`) and either `rsvg-convert` or `inkscape`.
import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const source = readFileSync(join(root, "src/lib/instagram-feature-series.ts"), "utf8");
const marker = "export const FEATURE_POSTS: FeaturePost[] = ";
const start = source.indexOf(marker);
const end = source.indexOf("\n];\n", start);
if (start < 0 || end < 0) throw new Error("Could not locate FEATURE_POSTS");
const features = Function(`return ${source.slice(start + marker.length, end + 2)}`)();
if (features.length < 24) throw new Error("The feature series needs at least 24 records.");
if (new Set(features.map((feature) => feature.id)).size !== features.length) {
  throw new Error("Feature ids must be unique.");
}

const palettes = [
  ["#0b66ff", "#00b8d9", "#eaf3ff"],
  ["#6d4aff", "#15b8a6", "#f0edff"],
  ["#006d77", "#f59e0b", "#e8f7f5"],
  ["#155eef", "#8b5cf6", "#edf4ff"],
  ["#007a5a", "#2e90fa", "#eafbf4"],
];

const escapeXml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

function wrap(value, max) {
  const words = String(value).split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    if (!line || `${line} ${word}`.length <= max) line = line ? `${line} ${word}` : word;
    else {
      lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function tspans(lines, x, firstY, lineHeight) {
  return lines
    .map(
      (line, index) =>
        `<tspan x="${x}" y="${firstY + index * lineHeight}">${escapeXml(line)}</tspan>`,
    )
    .join("");
}

function panel(x, label, lines, color, fill, textColor) {
  const body = lines
    .slice(0, 3)
    .map(
      (line, index) =>
        `<text x="${x + 30}" y="${524 + index * 46}" xml:space="preserve" font-family="DejaVu Sans Mono" font-size="26" font-weight="700" fill="${textColor}">${escapeXml(line)}</text>`,
    )
    .join("\n    ");
  return `
  <g>
    <rect x="${x}" y="420" width="446" height="256" rx="24" fill="${fill}" stroke="${color}" stroke-width="3"/>
    <rect x="${x + 28}" y="444" width="${label.length * 15 + 40}" height="38" rx="19" fill="${color}"/>
    <text x="${x + 48}" y="470" font-family="DejaVu Sans" font-size="19" font-weight="700" letter-spacing="2" fill="#ffffff">${label}</text>
    ${body}
  </g>`;
}

function posterSvg(feature, index) {
  const [primary, accent, tint] = palettes[index % palettes.length];
  const titleLines = wrap(feature.title, 26).slice(0, 2);
  const subtitleLines = wrap(feature.subtitle, 56).slice(0, 2);
  const rows = feature.points.slice(0, 3);
  const apiWidth = feature.api.length * 13 + 44;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350">
  <rect width="1080" height="1350" fill="#f8fbff"/>
  <rect width="1080" height="16" fill="${primary}"/>
  <circle cx="1010" cy="80" r="150" fill="${tint}"/>
  <circle cx="70" cy="1250" r="190" fill="${tint}"/>
  <text x="72" y="78" font-family="DejaVu Sans" font-size="31" font-weight="700" fill="#0a1733">EazyDataFix</text>
  <rect x="72" y="104" width="296" height="42" rx="21" fill="${primary}"/>
  <text x="220" y="133" text-anchor="middle" font-family="DejaVu Sans" font-size="18" font-weight="700" letter-spacing="1.5" fill="#ffffff">EAZYDATAFIX FEATURE</text>
  <rect x="382" y="104" width="${apiWidth}" height="42" rx="21" fill="#0a1733"/>
  <text x="${382 + apiWidth / 2}" y="132" text-anchor="middle" font-family="DejaVu Sans Mono" font-size="19" font-weight="700" fill="#ffffff">${escapeXml(feature.api)}</text>

  <text x="72" font-family="DejaVu Sans" font-size="54" font-weight="800" fill="#091b3a">${tspans(titleLines, 72, titleLines.length > 1 ? 226 : 262, 64)}</text>
  <text x="72" font-family="DejaVu Sans" font-size="27" font-weight="400" fill="#48617e">${tspans(subtitleLines, 72, 348, 36)}</text>
  ${panel(72, "BEFORE", feature.before, "#b54708", "#fff6ed", "#7a2e0e")}
  <circle cx="540" cy="548" r="30" fill="#0a1733"/>
  <path d="M530 532 L548 548 L530 564" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  ${panel(562, "AFTER", feature.after, "#067647", "#ecfdf3", "#085d3a")}

  <rect x="72" y="704" width="936" height="84" rx="20" fill="#0a1733"/>
  <text x="104" y="755" xml:space="preserve" font-family="DejaVu Sans Mono" font-size="23" font-weight="700" fill="#e6f1ff">${escapeXml(feature.code)}</text>
  ${rows
    .map((point, row) => {
      const y = 816 + row * 130;
      const rowColor = row % 2 === 0 ? primary : accent;
      return `
  <g transform="translate(72 ${y})">
    <rect x="0" y="0" width="936" height="108" rx="24" fill="#ffffff" stroke="#d8e4f2" stroke-width="2"/>
    <rect x="0" y="0" width="12" height="108" rx="6" fill="${rowColor}"/>
    <circle cx="70" cy="54" r="30" fill="${tint}" stroke="${rowColor}" stroke-width="3"/>
    <path d="M57 55 L66 64 L84 44" fill="none" stroke="${rowColor}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="124" y="46" font-family="DejaVu Sans" font-size="27" font-weight="700" fill="#102a4c">${escapeXml(point.label)}</text>
    <text x="124" y="82" font-family="DejaVu Sans" font-size="23" font-weight="400" fill="#48617e">${escapeXml(point.outcome)}</text>
  </g>`;
    })
    .join("")}

  <rect x="72" y="1228" width="936" height="70" rx="20" fill="#0a1733"/>
  <text x="108" y="1272" font-family="DejaVu Sans Mono" font-size="22" font-weight="700" fill="#ffffff">pip install eazydatafix</text>
  <text x="972" y="1272" text-anchor="end" font-family="DejaVu Sans" font-size="22" font-weight="600" fill="${accent}">eazydatafix.com</text>
</svg>`;
}

const hasCommand = (command) => spawnSync(command, ["--version"]).status === 0;
const renderer = hasCommand("rsvg-convert") ? "rsvg" : hasCommand("inkscape") ? "inkscape" : null;
if (!renderer) throw new Error("Install rsvg-convert or inkscape to render the posters.");

const outDir = join(root, "src/assets/instagram-fallback");
rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

const names = features.map((_, index) => String(index).padStart(2, "0"));
features.forEach((feature, index) => {
  const svgPath = join(outDir, `${names[index]}.svg`);
  const pngPath = join(outDir, `${names[index]}.png`);
  const jpgPath = join(outDir, `${names[index]}.jpg`);
  writeFileSync(svgPath, posterSvg(feature, index));
  if (renderer === "rsvg") execFileSync("rsvg-convert", [svgPath, "-o", pngPath]);
  else execFileSync("inkscape", [svgPath, `--export-filename=${pngPath}`]);
  execFileSync("convert", [pngPath, "-strip", "-interlace", "Plane", "-quality", "82", jpgPath]);
  rmSync(svgPath);
  rmSync(pngPath);
});

const lookup = `// GENERATED by scripts/generate-instagram-fallback-posters.mjs — do not edit by hand.
// One poster per record in instagram-feature-series.ts, in the same order.
${names.map((name) => `import poster${name} from "@/assets/instagram-fallback/${name}.jpg?inline";`).join("\n")}

const POSTERS = [
${names.map((name) => `  poster${name},`).join("\n")}
] as const;

/** Feature ids the posters were rendered from; must equal the FEATURE_POSTS order. */
export const FALLBACK_POSTER_FEATURE_IDS = [
${features.map((feature) => `  ${JSON.stringify(feature.id)},`).join("\n")}
] as const;

/** JPEG bytes of the poster rendered from FEATURE_POSTS[featureIndex]. */
export function fallbackPosterBytes(featureIndex: number) {
  const dataUrl = POSTERS[featureIndex];
  if (!dataUrl) throw new Error(\`No fallback poster exists for feature index \${featureIndex}.\`);
  const base64 = dataUrl.slice(dataUrl.indexOf(",") + 1);
  return Uint8Array.from(Buffer.from(base64, "base64"));
}
`;
writeFileSync(join(root, "src/lib/instagram-fallback-posters.ts"), lookup);
console.log(`Generated ${features.length} feature posters with ${renderer}.`);
