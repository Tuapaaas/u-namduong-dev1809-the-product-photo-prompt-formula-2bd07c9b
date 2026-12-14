// Construction notes:
// - Every photographic decision is locked in fixed wording (light direction,
//   fill, backdrop, angle, lens, aperture, sharpness, colour, exclusions),
//   so the seller only swaps the bracketed product/surface/prop slots.
// - The colour slot carries a warm-white default, so even that choice is
//   pre-made unless a brand colour is wanted.
// - The example uses an amber serum bottle on wet slate: a small, common
//   e-commerce product whose glass, label and prop all resolve into a
//   scene a studio could actually shoot, proving the slots work filled in.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `FORMULA: [PRODUCT] on [SURFACE] with [PROP], seamless matte [COLOR: warm white] backdrop, soft diffused key light 45° left, white fill card right, gentle shadow, eye-level three-quarter, 15° top-down, centred, 85mm lens, f/8, tack-sharp label and texture, true colours, premium e-commerce hero shot, photorealistic, no hands, no text, no watermark/distortion. Swap two slots.
EXAMPLE: Amber glass serum dropper bottle on wet dark slate with a eucalyptus sprig, seamless matte warm-white backdrop, soft diffused key light 45° left, white fill card right, gentle shadow, eye-level three-quarter, 15° top-down, centred, 85mm lens, f/8, tack-sharp label and glass texture, true colours, premium e-commerce hero shot, photorealistic, no hands, no text, no watermark/distortion.`;

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(`Wrote entry.txt (${entry.length} characters)`);
