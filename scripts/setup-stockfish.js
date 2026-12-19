/**
 * Copies the Stockfish engine build used in the browser into public/.
 * The lite single-threaded build is small (~1.8MB) and needs no
 * cross-origin isolation headers, so it works on any static host.
 * Run after upgrading the `stockfish` package: node scripts/setup-stockfish.js
 */

const fs = require('fs');
const path = require('path');

const sourceDir = path.join(path.dirname(require.resolve('stockfish/package.json')), 'bin');
const targetDir = path.join(__dirname, '..', 'public');
const files = fs.readdirSync(sourceDir).filter(f => /^stockfish-\d+-lite-single\.(js|wasm)$/.test(f));

if (files.length !== 2) {
  console.error(`Expected the lite-single .js and .wasm in ${sourceDir}, found: ${files.join(', ') || 'none'}`);
  process.exit(1);
}

// Old engine builds would otherwise linger next to the new ones
for (const old of fs.readdirSync(targetDir).filter(f => /^stockfish.*\.(js|wasm)$/.test(f))) {
  fs.unlinkSync(path.join(targetDir, old));
  console.log(`Removed ${old}`);
}

for (const file of files) {
  fs.copyFileSync(path.join(sourceDir, file), path.join(targetDir, file));
  console.log(`Copied ${file}`);
}
