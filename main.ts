// The World in One Picture - 6 December 2026.
//
// The entry is the committed entry.png: a split editorial illustration of
// the day's two biggest stories (the Fort Hood firing-squad execution at
// dawn, and the Fujian tunnel fire), with the headline and the day's other
// stories typeset over it. The image itself is the entry; this file is only
// the deterministic delivery mechanism the contest harness runs.
//
// This program only copies that committed image to the output directory,
// byte for byte. No network, no randomness, no drawing at run time: two
// runs always write the same bytes.
//
// Run with Node 22: `node main.ts` writes entry.png to MAKEFUN_OUTPUT_DIR
// (or /output when that variable is unset).
import { copyFileSync } from "node:fs";
import { join } from "node:path";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
copyFileSync(new URL("./entry.png", import.meta.url), join(out, "entry.png"));
