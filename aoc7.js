const math = require('mathjs');
const nerdamer = require('nerdamer');
const fs = require("node:fs");
const raw = fs.readFileSync('input7', "utf8");
const list = raw.split(/\r?\n/).map((s) => s.trim().split(/\s+/)).filter(Boolean);

function wrap(s) {
    return 'x' + s + 'x'
}
const pattern = /x[A-Z]+x/g;


let equationsx = [];
let equationsy = [];
list.forEach(clue => {
    if (clue[2] == 'at') {
        let [x, y] = clue[3].split(',').map(Number);
        equationsx.push(wrap(clue[0]) + '=' + x)
        equationsy.push(wrap(clue[0]) + '=' + y)
        return;
    }
    if (clue[3] == 'from') {
        let [x, y] = clue[2].split(',').map(Number);
        equationsx.push(wrap(clue[0]) + '=' + x + '+' + wrap(clue[4]))
        equationsy.push(wrap(clue[0]) + '=' + y + '+' + wrap(clue[4]))
    }
    if (clue[2] == 'between') {
        equationsx.push(wrap(clue[3]) + '=2*' + wrap(clue[0]) + '-' + wrap(clue[5]));
        equationsy.push(wrap(clue[3]) + '=2*' + wrap(clue[0]) + '-' + wrap(clue[5]));
    }
})


function simplifyExpr(expr) {
    const [leftRaw, rightRaw] = expr.split('=')
    const diff = `(${leftRaw}) - (${rightRaw})`;
    const expanded = nerdamer(diff).expand().toString();
    expr = `${expanded} = 0`;
    let matches = expr.match(pattern);
    let solve = nerdamer.solve(expr, matches[0]).toString().slice(1, -1).trim();
    expr = matches[0] + "=" + solve;
    return expr;
}


let current = 0;
let solved = false;
let xsol;
let shovel_x;
while (equationsx.length > 1 && !solved) {
    let changed = 0;
    let tmp = equationsx[current].split('=');
    for (let i = 0; i < equationsx.length; i++) {
        if (i == current)
            continue;
        let eq = equationsx[i];
        if (eq.includes(tmp[0])) {
            eq = eq.replaceAll(tmp[0], '(' + tmp[1] + ')')
            let parts = eq.split('=');
            eq = math.simplify(parts[0]) + '=' + math.simplify(parts[1])
            eq = simplifyExpr(eq);
            if (eq.includes('xXx') && eq.match(pattern).length == 1) {
                solved = true;
                xsol = eq.split('=')[1];
            }
            if (eq.includes('xSHOVELx') && eq.match(pattern).length == 1) {
                shovel_x = eq.split('=')[1];
            }
            equationsx[i] = eq;
            changed++;
        }
    }
    if (changed)
        equationsx[current] = null;
    else {
        current++;
    }
    equationsx = equationsx.filter(Boolean);
    if (current == equationsx.length - 1) {
        current = 0;
    }
}

solved = false;
let ysol;
let shovel_y;
while (equationsy.length > 1 && !solved) {
    let changed = 0;
    let tmp = equationsy[current].split('=');
    for (let i = 0; i < equationsy.length; i++) {
        if (i == current)
            continue;
        let eq = equationsy[i];
        if (eq.includes(tmp[0])) {
            eq = eq.replaceAll(tmp[0], '(' + tmp[1] + ')')
            let parts = eq.split('=');
            eq = math.simplify(parts[0]) + '=' + math.simplify(parts[1])
            eq = simplifyExpr(eq);
            if (eq.includes('xXx') && eq.match(pattern).length == 1) {
                solved = true;
                ysol = eq.split('=')[1];
            }
            if (eq.includes('xSHOVELx') && eq.match(pattern).length == 1) {
                shovel_y = eq.split('=')[1];
            }
            equationsy[i] = eq;
            changed++;
        }
    }
    if (changed)
        equationsy[current] = null;
    else {
        current++;
    }
    equationsy = equationsy.filter(Boolean);
    if (current == equationsy.length - 1) {
        current = 0;
    }
}

console.log("Part1:", shovel_x + ',' + shovel_y)
console.log("Part2:", xsol + ',' + ysol);



