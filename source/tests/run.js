// node tests/run.js  -> one line per test, then PASS/FAIL count. Exit code 1 on any failure.
import { readdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const dir = dirname(fileURLToPath(import.meta.url));
const t = {
  eq(a, b, m = '') { if (a !== b) throw new Error(`${m} expected ${JSON.stringify(b)} got ${JSON.stringify(a)}`); },
  near(a, b, m = '') { if (Math.abs(a - b) > 1e-6) throw new Error(`${m} expected ~${b} got ${a}`); },
  ok(v, m = 'not ok') { if (!v) throw new Error(m); },
};
let pass = 0, fail = 0;
for (const f of readdirSync(dir).filter((f) => f.endsWith('.test.js'))) {
  const mod = await import(pathToFileURL(join(dir, f)));
  for (const [name, fn] of Object.entries(mod.tests)) {
    try { fn(t); pass++; console.log('ok   ' + f + ' > ' + name); }
    catch (e) { fail++; console.log('FAIL ' + f + ' > ' + name + ': ' + e.message); }
  }
}
console.log(fail ? `FAIL ${fail} of ${pass + fail}` : `PASS ${pass}`);
process.exit(fail ? 1 : 0);
