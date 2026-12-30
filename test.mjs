// Runs the core tests of ant-colony-compiler.html in Node:  node test.mjs
// (plain global scope on purpose: node:vm contexts make the sim ~8x slower)
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('./ant-colony-compiler.html', import.meta.url), 'utf8');
new Function(html.match(/<script id="core">([\s\S]*?)<\/script>/)[1])();
const results = globalThis.ACC.runTests();
let pass = 0;
for (const r of results) {
  if (r.ok) pass++;
  console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}  (${r.ms} ms)${r.info ? '  — ' + r.info : ''}`);
}
console.log(`\nTests ${pass}/${results.length}`);
process.exit(pass === results.length ? 0 : 1);
