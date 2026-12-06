const fs = require("node:fs");
const raw = fs.readFileSync('input6', "utf8");
const list = raw.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);

let lights = new Map();
function parseInput() {
    list.forEach(line => {
        let [key, values] = line.split('-');
        let connections = values.split(',');
        let c = lights.get(key);
        if (!c) {
            c = new Set();
            lights.set(key, c);
        };
        connections.forEach(key2 => {
            let c2 = lights.get(key2)
            if (!c2) {
                c2 = new Set();
                lights.set(key2, c2);
            }
            c2.add(key);
            c.add(key2);
        })

    })
}

parseInput();
let to_remove = [...lights.entries()].filter(e => e[1].size == 2).map(e => e[0]);
let corners = [...to_remove];
let lights2 = new Map(lights);
let next_to_remove;
while (true) {
    next_to_remove = [];
    to_remove.forEach(key => {
        if (lights.has(key))
            next_to_remove.push(...lights.get(key))
        lights.delete(key);
    })
    if (lights.size == 1)
        break;
    to_remove = next_to_remove;
}
console.log("Part 1:", [...lights][0][0]);

const N = Math.sqrt(lights2.size);
let grid = Array.from({ length: N }, () => Array(N).fill(0));
let coords = {};
let current = corners[0];
grid[0][0] = current;
coords[current] = [0, 0]
let nexts = new Map();
let conns = [...lights2.get(current)];
conns.forEach(key => {
    nexts.set(key, [current])
})

grid[0][1] = conns[0];
coords[conns[0]] = [1, 0]
grid[1][0] = conns[1];
coords[conns[1]] = [0, 1]
let new_nexts = new Map();
for (const entry of nexts) {
    let [key, prevs] = entry;
    let conn = [...lights2.get(key)];
    conn.filter(conn_key => !prevs.includes(conn_key)).forEach(next_key => {
        let prevs = new_nexts.get(next_key) || [];
        prevs.push(key)
        new_nexts.set(next_key, prevs);
    })
}
nexts = new_nexts;
while (true) {
    let new_nexts = new Map();
    for (const entry of nexts) {
        let [key, prevs] = entry;
        let x, y;
        if (prevs.length == 1) {
            let [px, py] = coords[prevs[0]];
            if (px > py) {
                x = px + 1;
                y = py;
            } else {
                x = px;
                y = py + 1;
            }
        } else {
            let [px1, py1] = coords[prevs[0]]
            let [px2, py2] = coords[prevs[1]]
            if (Math.max(px1, px2) == Math.max(py1, py2)) {
                x = Math.max(px1, px2);
                y = x;
            } else if (Math.max(px1, px2) > Math.max(py1, py2)) {
                if (px1 > px2) {
                    x = px1;
                    y = py2;
                } else {
                    x = px2;
                    y = py1;
                }
            } else {
                if (py1 > py2) {
                    x = px2;
                    y = py1;
                } else {
                    x = px1;
                    y = py2;
                }
            }
        }
        grid[y][x] = key;
        coords[key] = [x, y]
        let conn = [...lights2.get(key)];
        conn.filter(conn_key => !prevs.includes(conn_key)).forEach(next_key => {
            let prevs = new_nexts.get(next_key) || [];
            prevs.push(key)
            new_nexts.set(next_key, prevs);
        })
    }
    if (new_nexts.size == 0)
        break;
    nexts = new_nexts;
}

while (true) {
    print();
    flipD(['1', '2', '3', '2026'])
    print();
    flipV(['1', '2', '3', '2026'])
}

function print() {
    if (coords['1'][0] - coords['2'][0] == 18 && coords['3'][0] - coords['2'][0] == 27 && coords['3'][0] - coords['1'][0] == 9 && coords['2'][1] - coords['1'][1] == 29) {
        let difx = 47 - coords['1'][0];
        let dify = 30 - coords['1'][1]
        console.log("Part 2:", coords['2026'][0] + difx, coords['2026'][1] + dify);
        process.exit(0);
    }
}

function flipD(keys) {
    keys.forEach(key => {
        let [x, y] = coords[key];
        coords[key] = [y, x]
    })
}
function flipV(keys) {
    keys.forEach(key => {
        let [x, y] = coords[key];
        coords[key] = [N - 1 - x, y]
    })
}


