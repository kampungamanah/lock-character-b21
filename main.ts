// Lock the Character, Lock the Look — make.fun text entry.
// Writes one reusable AI video formula (<= 1000 chars) to /output/entry.txt.
// The formula locks an animated character's identity across every shot:
// a verbatim identity block, a reference sheet, a fixed shot template,
// one voice profile, and a finish pipeline, plus a fix-it checklist.

import { mkdirSync, writeFileSync } from "node:fs";

const entry = [
  'LOCK THE LOOK: paste IDENTITY verbatim each prompt, never reword: "Nara,8yo,round face,amber bob,left braid,gap tooth,teal hoodie #1F8A8A,red shoes,4.5-head proportions". Only action,expression,bg,props change.',
  "1 REF SHEET: front/side/back+3 expressions, white bg; keep 3 hero frames.",
  '2 SHOT TEMPLATE: [IDENTITY]+[action]+[camera:wide/MS/CU,static/pan]+[light:day]+[style:flat 2D]+NEG"new face,hair/outfit change,extra fingers,blur,photoreal". Same seed+ref every shot; LoRA/adapter 0.7 if supported. Lock wardrobe,props,bg; end shot wide, start next at last frame.',
  "3 SOUND: one voice all lines (girl 8,bright,rate1.0,pitch+2); max12 words/line,0.3s pauses. Audio first; lip-sync to vowels. Ambience-24dB,music-18dB under speech,SFX on action frame.",
  "4 FINISH: denoise>deflicker>upscale2x>interpolate24fps; re-roll failed shot, same seed+ref. Export 1080x1920 H.264 12Mbps.",
  "FIX: drift>raise ref weight; outfit swap>repeat outfit words; age slide>restate age+proportions; flicker>deflicker first.",
].join("\n");

// Gate guard: the sealed scorer accepts 1..1000 characters of UTF-8 text.
const charCount = [...entry].length;
if (charCount < 1 || charCount > 1000 || entry.trim().length === 0) {
  throw new Error(`entry length ${charCount} outside gate 1..1000`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(`wrote /output/entry.txt (${entry.length} chars)`);
