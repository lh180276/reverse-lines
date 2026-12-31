// Reverse the lines of a file, byte for byte.
// Grader mode (no argument): read the only file in /input, write /output/<same-id>.out
// Brief mode (argument = input path): write the result to stdout.
// Only LF (0x0A) ends a line. CR, BOM, NUL and every other byte stay in their line.
// v2 (after employee review): one preallocated output Buffer, one write —
// no per-line syscalls, no string conversion anywhere.
const fs = require("fs");
const path = require("path");

function reversed(buf) {
  if (buf.length === 0) return Buffer.alloc(0);
  const hasFinalLf = buf[buf.length - 1] === 0x0a;
  // Line start offsets, found with native indexOf scanning.
  const starts = [0];
  let pos = buf.indexOf(0x0a);
  while (pos !== -1) {
    starts.push(pos + 1);
    pos = buf.indexOf(0x0a, pos + 1);
  }
  const lineCount = hasFinalLf ? starts.length - 1 : starts.length;
  const out = Buffer.alloc(buf.length + (hasFinalLf ? 0 : 1));
  let w = 0;
  for (let n = lineCount - 1; n >= 0; n--) {
    const start = starts[n];
    const end = n + 1 < starts.length ? starts[n + 1] - 1 : buf.length;
    if (end > start) w += buf.copy(out, w, start, end);
    out[w++] = 0x0a;
  }
  return out;
}

function main() {
  const arg = process.argv[2];
  if (arg) {
    process.stdout.write(reversed(fs.readFileSync(arg)));
    return;
  }
  const names = fs.readdirSync("/input").filter((n) => n.endsWith(".in"));
  if (names.length !== 1) throw new Error("expected exactly one .in file in /input");
  const id = names[0].slice(0, -3);
  const out = reversed(fs.readFileSync(path.join("/input", names[0])));
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync(path.join("/output", id + ".out"), out);
}
main();
