import { mkdirSync, writeFileSync } from "node:fs";

const A =
  "2LOOP0-2s:06:00alarm+$blur'AI farmed overnight—one bled'loops:$+which|" +
  "CAP:karaoke≤3w,MontXB64,live+$+verbs yellow,loss red,y62%|";
const B =
  "BEATS:2:00faucet,3:30swap,5:00stake,rehook@14'which?',loss@18,unblur@23=payoff,'Recover tomorrow?'@27→alarm|" +
  "Kling9:16,ElevenLabs1.05x,CapCut|alarm+skin";

const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(out + "/entry.txt", A + B);
