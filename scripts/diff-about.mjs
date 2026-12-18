import { readFileSync } from "node:fs";
import { PNG } from "pngjs";

const a = PNG.sync.read(readFileSync("/tmp/about-shots/orig.png"));
const b = PNG.sync.read(readFileSync("/tmp/about-shots/local.png"));
const w = Math.min(a.width, b.width), h = Math.min(a.height, b.height);
const T = 32;
const seg = (y0, y1) => {
  let c = 0;
  for (let y = y0; y < y1; y++)
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      if (Math.abs(a.data[i] - b.data[i]) > T ||
          Math.abs(a.data[i+1] - b.data[i+1]) > T ||
          Math.abs(a.data[i+2] - b.data[i+2]) > T) c++;
    }
  return c;
};
const header = seg(0, 90), main = seg(90, 2560), footer = seg(2560, h);
const total = header + main + footer;
console.log(`header(0-90): ${header}  main(90-2560): ${main}  footer(2560+): ${footer}`);
console.log(`total: ${total}/${w*h} (${((total/(w*h))*100).toFixed(3)}%)`);
