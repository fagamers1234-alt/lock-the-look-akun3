// Lock the Character, Lock the Look — make.fun entry Akun 3
// Writes ONE reusable AI video formula (<=1000 chars) to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "1) SHEET: original Milo,9, tan face, head:body 1:4. Make front/side/back/¾, 6 expressions, outfit/prop close-ups, flat light; pick hero ref, seed 4217. 2) ANCHORS verbatim every prompt: 'Milo: short curly black hair, amber eyes, gap tooth, teal hoodie, mustard shorts, red sneakers, star pendant, same face/outfit.' 3) SHOT: '[ANCHORS], [action/emotion], [place], [wide/medium/close], [static/push-in/pan], 3D animation, cinematic light, hero ref, seed 4217, ref-weight .8/LoRA if any; negative: changed face/hair/outfit, extra fingers, text, flicker.' 4) CONTINUITY: lock hair/outfit/pendant/prop/set colors; match eyeline, screen direction, light; chain last good frame. 5) SOUND: dialogue first; one voice clone (cheerful boy ~220Hz, same mic/room); phoneme lip-sync, head <30°; ambience −24dB, music −18dB, SFX on action. 6) QC: 3 frames/shot vs ref, reject drift; upscale 2×, 24fps interp., denoise, export 1080p. FIX drift→↑ref-weight ↓motion; lips→shorten/re-sync; wardrobe→restate anchors.";

if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-1000`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
