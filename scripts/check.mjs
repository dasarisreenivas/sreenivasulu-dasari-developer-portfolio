import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { projects, filterProjects, profile, education } from '../src/content.js';

assert.equal(filterProjects('All work').length, 3);
assert.equal(filterProjects('Full stack').length, 2);
assert.deepEqual(filterProjects('AI & research').map(p => p.id), ['research']);
assert.equal(new Set(projects.map(p => p.id)).size, projects.length);
for (const project of projects) {
  assert.equal(new URL(project.github).hostname, 'github.com');
  assert.ok(project.details.length && project.stack.length);
}
assert.equal(education[0].grade, '9.35');
assert.ok(existsSync(new URL(`../public${profile.resume}`, import.meta.url)));
assert.ok(readFileSync(new URL(`../public${profile.resume}`, import.meta.url)).subarray(0, 4).equals(Buffer.from('%PDF')));
assert.ok(profile.email.includes('@'));
console.log('Content, project filters, source links, and résumé checks passed.');
