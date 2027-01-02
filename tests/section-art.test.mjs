import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));

const sectionSlugs = ["lesson-method", "content", "accessibility"];

test('section illustrations are self-contained, motion-safe and have stills', () => {
  const art = path.join(root, 'assets', 'readme', 'sections');
  const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
  for (const slug of sectionSlugs) {
    const animated = fs.readFileSync(path.join(art, slug+'.svg'),'utf8');
    const still = fs.readFileSync(path.join(art, slug+'-still.svg'),'utf8');
    assert.ok(Buffer.byteLength(animated,'utf8') < 18000);
    assert.match(animated, /@keyframes /);
    assert.match(animated, /prefers-reduced-motion:reduce/);
    assert.doesNotMatch(still, /@keyframes|<animate/);
    assert.equal(animated.replace(/\s*<style>[\s\S]*?<\/style>/,''), still.replace('\n \n','\n'));
    for (const svg of [animated, still]) {
      assert.match(svg, /viewBox="0 0 1200 300"/);
      assert.match(svg, /role="img"/);
      assert.match(svg, /<title[^>]*>[^<]+<\/title>/);
      assert.match(svg, /<desc[^>]*>[^<]+<\/desc>/);
      assert.doesNotMatch(svg, /<(?:script|foreignObject|image|a)(?:\s|>)|\son\w+=|\shref=/i);
    }
    const marker = '<picture><source media="(prefers-reduced-motion: reduce)" srcset="./assets/readme/sections/'+slug+'-still.svg" /><img src="./assets/readme/sections/'+slug+'.svg" width="100%" alt="';
    assert.equal(readme.split(marker).length-1,1);
  }
});
