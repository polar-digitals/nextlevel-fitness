const fs = require('fs');

const files = [
  'app/services/page.tsx',
  'app/pricing/page.tsx',
  'app/page.tsx',
  'app/classes/page.tsx',
  'app/about/page.tsx'
];

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/\/hero-gym\.png/g, '/Hero.jpg');
  content = content.replace(/\/About\.png/g, '/photo_2026-05-09_08-39-32.jpg');
  content = content.replace(/\/classes-hero\.png/g, '/photo_2026-05-09_08-39-01.jpg');
  fs.writeFileSync(file, content, 'utf8');
});
console.log('Images replaced!');
