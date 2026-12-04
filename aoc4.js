const fs = require("node:fs");
const raw = fs.readFileSync('input4', "utf8");
const list = raw.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
let letters_set = "roygbv".split('');
let total = 0;

list.forEach((s) => {
    total += findMatch(s);
})

console.log("Part 1:", total);
function findMatch(s) {
    let letters = s.match(/[^?]/g);
    if (!letters) {
        //console.log(s, 'trivial: 1');
        return 1;
    }
    let regex = new RegExp(`^${s.replace(/\?/g, '.')}$`);
    for (const a of allSequencesUpTo(letters_set, s.length)) {
        let count = checkMatch(s, a, regex);
        if (count > 0) {
            return count;
        }
    }

    console.log(s, 'no match');
    return 0;
}

function checkMatch(s, p, regex) {
    let pstr = p.join('');
    let fullstr = repeatUntilLength(pstr, s.length);
    if (regex.test(fullstr)) {
        //console.log(s, pstr, fullstr, pstr.length);
        return pstr.length;
    }
    return 0;
}

function repeatUntilLength(s, len) {
    let result = '';
    while (result.length < len) {
        result += s;
    }
    return result.slice(0, len);
}

function* allSequencesUpTo(elements, maxM) {
    let level = [[]];

    for (let k = 1; k <= maxM; k++) {
        const next = [];
        for (const prefix of level) {
            for (const e of elements) {
                const seq = [...prefix, e];
                next.push(seq);
                yield seq;
            }
        }
        level = next;
    }
}

function findLength(pattern) {
    let best = pattern.length
    for (const e of letters_set) {
        let len = findSequence(e, best, pattern);
        if (len > 0 && len < best) {
            best = len;
        }
    }
    return best;
}

let f = list.flatMap((s) => s.split(''));
console.log("Part 2:", findLength(f));

function findSequence(s, best, pattern) {
    for (let i = s.length; i <= pattern.length; i++) {
        let toadd = pattern.slice(s.length, i).join('');
        let seq = s + toadd;
        if (seq.length > best) {
            return 0;
        }
        let final = repeatUntilLength(seq, pattern.length);
        if (compare(final, pattern)) {
            return seq.length;
        }
    }
    return 0;
}

function compare(a, b) {
    for (let i = 0; i < a.length; i++) {
        if (a[i] != b[i] && a[i] != '?' && b[i] != '?') {
            return false;
        }
    }
    return true;
}