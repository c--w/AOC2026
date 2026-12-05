const input1 = "[5] [*6] [1->9] [oct] [/3] [3] [*7] [bksp] [0->9]";
const opers = input1.split(/\s+/).map((s) => s.trim().slice(1, -1));

function compute(result, op, check) {
    let current = result;
    if (op.startsWith("*")) {
        current *= parseInt(op.slice(1));
    } else if (op.startsWith("/")) {
        current /= parseInt(op.slice(1));
        current = Math.floor(current);
    } else if (op.includes("->")) {
        let map = (op.match(/\d+/g) ?? []).map(Number);
        current = parseInt(('' + current).replaceAll(map[0], map[1]))
    } else if (op == 'bksp') {
        if (current < 10)
            current = 0;
        else
            current = parseInt(('' + current).slice(0, -1));
    } else if (op == 'oct') {
        current = parseInt(current.toString(8));
    } else {
        current = parseInt('' + current + op);
    }
    if (!check || current.toString().length < 5)
        return current;
    else
        return result;
}

function traverse1(current, level, max, results) {
    for (const op of opers) {
        let result = compute(current, op, false);
        results.add(result);
        if (level < max)
            traverse1(result, level + 1, max, results);
    }
}

const results1 = new Set();
traverse1(0, 0, 2, results1)
console.log('Part1:', Array.from(results1).reduce((acc, val) => acc + val, 0))


function traverse2(current) { // bilo bi bolje bez rekurzije ali zadatak srećom nije premašio stack size limit
    for (const op of opers) {
        let result = compute(current, op, true);
        if (!results2.has(result)) {
            results2.add(result);
            traverse2(result);
        }
    }
}

const results2 = new Set();
traverse2(0);
let b = Array.from(results2)
console.log('Part2:', b.reduce((acc, val) => acc + val, 0))