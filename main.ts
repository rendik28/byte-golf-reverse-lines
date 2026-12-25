import fs from "fs";
const n = fs.readdirSync("/input")[0];
const t = fs.readFileSync("/input/" + n, "utf8");
const p = "/output/" + n.replace(".in", ".out");
const o = [...t].reverse().join("").split("\n").reverse().join("\n");
fs.writeFileSync(p, o);
if (t && !t.endsWith("\n")) fs.appendFileSync(p, "\n");
