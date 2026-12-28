'use strict';

const fs = require('node:fs');
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');

process.chdir(__dirname);
const read = name => fs.readFileSync(name, 'utf8');

// The sources share one script scope. Keep game.js last so the declarations
// and the DOM controls exist before boot starts.
const modules = [
  'motion', 'sound', 'mistart', 'inkwork', 'finery', 'spell-ink', 'spells', 'attire', 'magic', 'threat-art', 'powers',
  'regalia', 'guardians', 'elders', 'dragon-ink', 'solar', 'arms', 'ground', 'battle', 'land',
  'field-ink', 'field', 'rite-ink', 'signatures', 'rites', 'rite-art', 'ground-art', 'world', 'ui', 'landing', 'costume', 'chapterui', 'status', 'guide', 'bag',
  'pixi-world', 'impact', 'display', 'wild-ink', 'patrol', 'species', 'locals', 'relay', 'clearing', 'game'
];
const game = modules.map(name => read('src/' + name + '.js')).join('\n\n');
const library = '/*\n' + read('vendor/PIXI-LICENSE.txt') + '\n*/\n' + read('vendor/pixi.min.js');
const html = read('src/shell.html').replace(/\{\{([^}]+)\}\}/g, (_, name) => {
  if (name === 'PIXI') return library;
  if (name === 'GAME') return game;
  assert(/^(art|music)\/[\w-]+\.(png|webp|mp3)$/.test(name), 'Unknown asset ' + name);
  return fs.readFileSync('assets/' + name).toString('base64');
});
assert(!html.includes('{{GAME}}'));
new Function(html.slice(html.lastIndexOf('<script>') + 8, html.lastIndexOf('</script>')));
if (process.argv.includes('--check')) {
  assert(read('index.html') === html, 'Run node build.cjs to refresh index.html');
} else {
  fs.writeFileSync('index.html', html);
}
console.log('index.html', Buffer.byteLength(html), 'bytes', createHash('sha256').update(html).digest('hex'));
