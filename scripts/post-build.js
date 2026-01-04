import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

// Copy manifest.json to dist
const manifest = JSON.parse(fs.readFileSync(path.join(rootDir, 'manifest.json'), 'utf8'));
fs.writeFileSync(path.join(distDir, 'manifest.json'), JSON.stringify(manifest, null, 2));
console.log('✓ Copied manifest.json');

// Copy icons from public to dist
const publicDir = path.join(rootDir, 'public');
if (fs.existsSync(publicDir)) {
  const icons = fs.readdirSync(publicDir).filter(f => f.startsWith('icon') && f.endsWith('.png'));
  icons.forEach(icon => {
    fs.copyFileSync(path.join(publicDir, icon), path.join(distDir, icon));
    console.log(`✓ Copied ${icon}`);
  });
}

console.log('\n✨ Extension build complete! Load the "dist" folder in Chrome.');
console.log('   Go to chrome://extensions, enable Developer Mode, and click "Load unpacked".\n');
