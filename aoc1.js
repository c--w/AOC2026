const fs = require("node:fs");
const raw = fs.readFileSync('input1', "utf8");
const list = raw.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
let o = {};

for (let i = 0; i < list.length; i++) {
    o[list[i]] = (o[list[i]] || 0) + 1;
}
let sorted = Object.keys(o).sort((a, b) => o[b] - o[a]);
let n = sorted.length;
console.log(Number(sorted[0]) * Number(sorted[1]) * Number(sorted[2]));
console.log(Number(sorted[n - 1]) * Number(sorted[n - 2]) * Number(sorted[n - 3]));
