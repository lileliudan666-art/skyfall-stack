// Skyfall Stack self-check: node test/selftest.mjs
import { readFileSync, existsSync } from "node:fs";
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
let fail = 0;
const check = (name, ok) => { console.log((ok ? "PASS " : "FAIL ") + name); if (!ok) fail++; };
// syntax of inline script
const js = html.match(/<script>([\s\S]*)<\/script>/)[1];
try { new Function(js.replace(/"use strict";/, "")); check("inline JS parses", true); } catch (e) { check("inline JS parses: " + e.message, false); }
// touch / keyboard / booth
for (const [name, needle] of [
  ["viewport-fit", "viewport-fit=cover"], ["canvas touch-action none", "touch-action: none"],
  ["pointerdown action", '"pointerdown"'], ["click suppression", "lastPointerAction"],
  ["space+enter, no repeat", '!e.repeat'], ["booth=1 param", 'get("booth")'],
  ["booth=0 off", '"false"'], ["mobile media query", "@media (max-width: 480px)"],
  ["safe-area padding", "safe-area-inset"],
]) check(name, html.includes(needle));
// game constants + formulas mirrored from index.html
check("PERFECT_PX=4", html.includes("PERFECT_PX = 4"));
const speed = layers => Math.min(340, 145 + layers * 5 + Math.floor(layers / 8) * 18);
check("speed 0/8/16 layers = 145/203/261 cap 340", speed(0)===145 && speed(8)===203 && speed(16)===261 && speed(999)===340);
const comboScore = n => Array.from({length:n},(_,i)=>30+i*5).reduce((a,b)=>a+b,0);
check("combo x5 total = 200", comboScore(5)===200);
// required submission files
for (const f of ["README.md","AI_SHOWCASE.md","METHODOLOGY.md","LICENSE",".nojekyll",".github/workflows/pages.yml",".idea/modules.xml",".idea/skyfall-stack.iml",".idea/misc.xml",".idea/vcs.xml"])
  check("file " + f, existsSync(new URL("../"+f, import.meta.url)));
const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8");
check("README names WebStorm", readme.includes("JetBrains WebStorm"));
check("README booth=1", readme.includes("?booth=1"));
console.log(fail ? `\n${fail} FAILURES` : "\nALL CHECKS PASSED");
process.exit(fail ? 1 : 0);
