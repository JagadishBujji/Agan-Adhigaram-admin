// Runs after npm run build:staging. Keeps search engines away from the staging site:
// adds a noindex tag to build/index.html. Live builds never run this.
const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '..', 'build', 'index.html');
const tag = '<meta name="robots" content="noindex, nofollow">';
const html = fs.readFileSync(file, 'utf8');
if (!html.includes(tag)) {
  if (!html.includes('<head>')) throw new Error('no <head> in build/index.html');
  fs.writeFileSync(file, html.replace('<head>', `<head>${tag}`));
}
console.log('staging build marked noindex');
