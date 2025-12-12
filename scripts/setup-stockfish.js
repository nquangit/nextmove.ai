/**
 * Setup script to copy Stockfish engine files to public directory
 * Run with: node scripts/setup-stockfish.js
 */

const fs = require('fs');
const path = require('path');

const sourceDir = path.join(__dirname, '..', 'node_modules', 'stockfish.js');
const targetDir = path.join(__dirname, '..', 'public');

const files = ['stockfish.js', 'stockfish.wasm', 'stockfish.wasm.js'];

console.log('📋 Copying Stockfish files to public directory...\n');

files.forEach(file => {
  const sourcePath = path.join(sourceDir, file);
  const targetPath = path.join(targetDir, file);
  
  try {
    fs.copyFileSync(sourcePath, targetPath);
    console.log(`✅ Copied ${file}`);
  } catch (error) {
    console.error(`❌ Failed to copy ${file}: ${error.message}`);
  }
});

console.log('\n🎉 Done! Stockfish is ready to use.');
