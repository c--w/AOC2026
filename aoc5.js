const input1 = "[5] [*6] [1->9] [oct] [/3] [3] [*7] [bksp] [0->9]";
const opers = input1.split(/\s+/).map((s) => s.trim().slice(1, -1));
const combinations = []
const results = new Set();

function pickElements(depth, maxDepth, source, current) {
    for (let i = 0; i < source.length; i++) {
        let my_current = [...current];
        my_current.push(source[i]);
        if (depth == maxDepth) {
            combinations.push(my_current);
        } else {
            pickElements(depth + 1, maxDepth, source, my_current);
        }
    }
}

pickElements(0, 2, opers, [])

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

for (const combo of combinations) {
    let result = 0;
    for (const op of combo) {
        result = compute(result, op);
        results.add(result);
    }
}

let a = Array.from(results)
console.log('Part1:', a.reduce((acc, val) => acc + val, 0));

function traverse(current, results) {
    for (const op of opers) {
        let result = compute(current, op, true);
        if (result != current && !results.has(result)) {
            results.add(result);
            traverse(result, results);
        }
    }
}

const results2 = new Set();
traverse(0, results2);
let b = Array.from(results2)
console.log('Part2:', b.reduce((acc, val) => acc + val, 0))