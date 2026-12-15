// Next.js on Windows writes the prefetch files as folders (shop/__next.shop/__PAGE__.txt),
// while the browser asks for shop/__next.shop.__PAGE__.txt. This puts them where they are expected.
// On Linux and macOS there is nothing to move.
import { existsSync, readdirSync, renameSync, rmSync } from "node:fs";
import { join } from "node:path";

let moved = 0;
function flatten(page, dir, name) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const from = join(dir, entry.name), flat = `${name}.${entry.name}`;
    if (entry.isDirectory()) flatten(page, from, flat);
    else { renameSync(from, join(page, flat)); moved++; }
  }
}
function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === "_next") continue;
    const path = join(dir, entry.name);
    if (entry.name.startsWith("__next.")) { flatten(dir, path, entry.name); rmSync(path, { recursive: true }); }
    else walk(path);
  }
}
if (existsSync("out")) walk("out");
if (moved) console.log(`Moved ${moved} prefetch files`);
