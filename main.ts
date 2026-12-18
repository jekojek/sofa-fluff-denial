// Sofa Fluff Denial — writes the entry picture to /output/entry.png.
// Node 22, standard library only, no network, no arguments.
// The picture is committed as entry.png beside this file; the program
// validates it against the gate (whole PNG, 1024x1024, at most 1 MiB)
// and copies it byte-for-byte, so both grader runs are identical.
// Scene: one golden retriever, one raised paw of denial, one gutted
// teal sofa — the fluff is the evidence, the eyes are the alibi.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

const bytes = readFileSync(source);
const size = statSync(source).size;

const PNG_SIGNATURE = [137, 80, 78, 71, 13, 10, 26, 10];
if (bytes.length < 33 || PNG_SIGNATURE.some((b, i) => bytes[i] !== b)) {
  throw new Error("entry.png is not a PNG");
}
if (bytes.toString("ascii", 12, 16) !== "IHDR") {
  throw new Error("entry.png first chunk is not IHDR");
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry.png is ${width}x${height}, gate requires 1024x1024`);
}
// Walk every chunk: each must fit inside the file and the walk must end
// exactly at IEND, so a truncated or padded file is refused, not copied.
let offset = 8;
let sawIend = false;
while (offset + 12 <= bytes.length) {
  const length = bytes.readUInt32BE(offset);
  const type = bytes.toString("ascii", offset + 4, offset + 8);
  if (offset + 12 + length > bytes.length) {
    throw new Error(`entry.png chunk ${type} overruns the file`);
  }
  offset += 12 + length;
  if (type === "IEND") {
    sawIend = true;
    break;
  }
}
if (!sawIend || offset !== bytes.length) {
  throw new Error("entry.png does not end cleanly at IEND");
}
if (size > 1_048_576) {
  throw new Error(`entry.png is ${size} bytes, gate allows at most 1048576`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

const sha256 = createHash("sha256").update(bytes).digest("hex");
console.log(`wrote ${target}: ${width}x${height} PNG, ${size} bytes, sha256 ${sha256}`);
