// Copies embargoed images into public/ ONLY when the embargo is switched off (npm run dev:full / build:full).
import fs from "node:fs"; import path from "node:path";
const open = process.env.NEXT_PUBLIC_EMBARGO === "off";
const src = "private-assets", dest = "public/assets/embargoed";
fs.rmSync(dest, { recursive: true, force: true });
if (open && fs.existsSync(src)) {
  fs.mkdirSync(dest, { recursive: true });
  for (const f of fs.readdirSync(src)) fs.copyFileSync(path.join(src, f), path.join(dest, f));
  console.log("EMBARGO OFF: embargoed images copied to public/. Do not deploy this build publicly.");
} else console.log("EMBARGO ON: embargoed images and data are withheld.");
