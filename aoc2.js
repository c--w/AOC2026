const fs = require("node:fs");
const raw = fs.readFileSync('input2', "utf8");
let color_map = {};
"roygbv".split('').forEach((c, i) => {
    color_map[c] = i;
});

let list = raw.split('');
console.log(distance(list));

list.sort((a, b) => color_map[a] - color_map[b]);
let ind = list.indexOf('o');
let list2 = list.splice(ind, list.length - ind).reverse();
list = list.concat(list2);
console.log(distance(list));

function distance(list) {
    let d = 0;
    let current = 0;
    list.forEach((c) => {
        let diff = color_map[c] - current;
        if (diff == 0)
            d += 6;
        else
            d += (diff + 6) % 6;
        current = color_map[c];
    });
    return d;
}