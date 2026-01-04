// Simple script to copy SVG as placeholder icons
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const publicDir = path.resolve(__dirname, '../public');
const svgContent = fs.readFileSync(path.join(publicDir, 'icon.svg'), 'utf8');

// For now, we'll create a simple HTML file that can render the SVG
// In production, you'd want to use a proper SVG-to-PNG converter
const sizes = [16, 48, 128];

sizes.forEach(size => {
  const scaledSvg = svgContent
    .replace('width="128"', `width="${size}"`)
    .replace('height="128"', `height="${size}"`)
    .replace('viewBox="0 0 128 128"', `viewBox="0 0 128 128"`);

  // Write SVG files with size suffix for now
  fs.writeFileSync(path.join(publicDir, `icon${size}.svg`), scaledSvg);
});

console.log('Icon files generated successfully!');
console.log('Note: These are SVG files. For production, convert to PNG using an online tool or sharp package.');
