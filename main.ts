import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines = [
  "Plumbers lose emergency jobs to voicemail; sell them the fix. Today (day 1): your agent lists 150 firms (4+ stars, phone number, no online booking) and builds a demo: instant text-back for missed calls (\"Sorry we missed you; reply with the job and a photo\") plus replies to unanswered reviews. Cost $0: free hosting, your phone, payment link.",
  "Days 2-6: call or walk into 25 a day (125 total); demo it live — ring their number, let it miss, show the text land. Offer: \"Set up today for $249, paid by link first; one saved emergency job covers it.\" Assume 100 no/voicemail, 25 conversations, 5 yeses (4%).",
  "Agent delivers each in ~1 hour: trial text-back number, review replies, booking link on their Google profile. Day 7: chase maybes, finish setups.",
  "Math: 5 x $249 = $1,245, minus ~3% card fees = ~$1,208 banked, $0 spent. If only 4 close ($996), a $149 review-only pack to two refusers covers it.",
];

const text = lines.join("\n") + "\n";
if (text.trim().length < 1 || [...text].length > 900) {
  throw new Error(`entry length out of gate: ${[...text].length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${[...text].length} chars) to ${outDir}`);
