const fs = require('fs');
const path = require('path');

const rootDir = __dirname;
const outDir = path.join(rootDir, 'out');

console.log('Starting build and synchronization process...');

// Clean up any remaining zip files in root or out
const zipFilesToRemove = [
  path.join(rootDir, 'out.zip'),
  path.join(rootDir, 'grating-update-only.zip'),
  path.join(rootDir, 'pune-update-only.zip'),
  path.join(outDir, 'out.zip'),
  path.join(outDir, 'grating-update-only.zip'),
  path.join(outDir, 'pune-update-only.zip')
];

for (const zf of zipFilesToRemove) {
  if (fs.existsSync(zf)) {
    try {
      fs.unlinkSync(zf);
      console.log(`Cleaned up zip file: ${path.basename(zf)}`);
    } catch (e) {}
  }
}

// Directories and files to exclude from the live out directory
const excludeList = new Set([
  'node_modules',
  '.git',
  '.gemini',
  'out',
  'package.json',
  'package-lock.json',
  'vercel.json',
  'build.js',
  'create_page.js',
  'design.js',
  'fix.js',
  'fix_hydration.js',
  'inject_crm_script.js',
  'inject_global_script.js',
  'update_canonicals.js',
  'update_h1_h2.js',
  'update_metadata.js'
]);

function shouldExclude(name) {
  if (excludeList.has(name)) return true;
  if (name.endsWith('.py') || name.endsWith('.log') || name.endsWith('.zip')) return true;
  if (name.startsWith('create_') && name.endsWith('.js')) return true;
  return false;
}

const now = new Date();

function copyRecursiveSync(src, dest) {
  const stats = fs.statSync(src);
  if (stats.isDirectory()) {
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest, { recursive: true });
    }
    const entries = fs.readdirSync(src);
    for (const entry of entries) {
      const srcPath = path.join(src, entry);
      const destPath = path.join(dest, entry);
      copyRecursiveSync(srcPath, destPath);
    }
    try {
      fs.utimesSync(dest, now, now);
    } catch (e) {}
  } else {
    fs.copyFileSync(src, dest);
    try {
      fs.utimesSync(dest, now, now);
    } catch (e) {}
  }
}

// Ensure out directory exists
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

// Copy all eligible files and directories
const items = fs.readdirSync(rootDir);
let copiedCount = 0;

for (const item of items) {
  if (shouldExclude(item)) continue;

  const srcPath = path.join(rootDir, item);
  const destPath = path.join(outDir, item);

  try {
    copyRecursiveSync(srcPath, destPath);
    copiedCount++;
  } catch (err) {
    console.error(`Error copying ${item}:`, err.message);
  }
}

// Update timestamp on outDir itself
try {
  fs.utimesSync(outDir, now, now);
} catch (e) {}

console.log(`\n===========================================`);
console.log(`Build completed successfully!`);
console.log(`Synchronized ${copiedCount} root items into the 'out/' folder.`);
console.log(`All files in 'out/' updated with timestamp: ${now.toLocaleTimeString()}`);
console.log(`No zip files created. Live distribution updated directly in: ${outDir}`);
console.log(`===========================================\n`);
