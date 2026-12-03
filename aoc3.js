const fs = require("node:fs");
const raw = fs.readFileSync('input3', "utf8");
const list = raw.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
let h = list.length;
let w = list[0].length;

let num = h * w;
let f = list.flatMap((s) => s.split('').map((c) => c == '#' ? 1 : 0));
let total1 = 0;
let total2 = 0;
for (let i = 0; i < num; i++) {
    if (f[i] == 1) {
        let x1 = i % w;
        let y1 = Math.floor(i / w);
        for (let j = i + 1; j < num; j++) {
            let x2 = j % w;
            let y2 = Math.floor(j / w);
            if (x2 < x1) // only check points to the right - those to the left are included in found squares for other points
                continue;
            if (f[j] == 1) {
                let difx = x2 - x1;
                let dify = y2 - y1;
                let x3 = x1 - dify;
                let y3 = y1 + difx;
                let x4 = x2 - dify;
                let y4 = y2 + difx;
                if (x3 + y3 * w < i || x4 + y4 * w < i) // only check points that are "after" the first point in the list, to avoid double counting
                    continue;
                if (x3 >= 0 && x3 < w && y3 >= 0 && y3 < h && x4 >= 0 && x4 < w && y4 >= 0 && y4 < h) { // check if the other two points are in bounds
                    if (f[y3 * w + x3] == 1 && f[y4 * w + x4] == 1) {
                        total2++;
                        if (y2 == y1) // if the first two points are on the same horizontal line, then this is a square from first task
                            total1++;
                    }
                }

            }
        }
    }
}
console.log(total1);
console.log(total2);