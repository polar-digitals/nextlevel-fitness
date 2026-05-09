const fs = require('fs');
const path = require('path');

const walkSync = (dir, filelist = []) => {
  fs.readdirSync(dir).forEach(file => {
    const dirFile = path.join(dir, file);
    try { filelist = walkSync(dirFile, filelist); }
    catch (err) { if (err.code === 'ENOTDIR' || err.code === 'EBADF') filelist.push(dirFile); }
  });
  return filelist;
};

const files = walkSync('c:\\Users\\hp\\OneDrive\\Documents\\AntiGravity\\next-level-fitness\\app').filter(f => f.endsWith('.tsx') || f.endsWith('.ts') || f.endsWith('.css') || f.endsWith('.json'));

for (let file of files) {
  let content = fs.readFileSync(file, 'utf8');
  let original = content;

  // Replace text
  content = content.replace(/Rue Fitness/g, 'Next-Level Fitness');
  content = content.replace(/RUE FITNESS/g, 'NEXT-LEVEL FITNESS');
  content = content.replace(/ruefitness\.com/g, 'nextlevelfitness.com');
  
  // Replace Phone
  content = content.replace(/\+251 98 621 2121/g, '+251 90 633 1122');
  content = content.replace(/\+251 902 67 77 69/g, ''); // Clear other phones
  content = content.replace(/\+251 911 80 77 69/g, ''); // Clear other phones

  // Replace Address
  content = content.replace(/Fikremariam Aba Techan St/g, 'Elilta Real-estate - 5th floor');
  content = content.replace(/Fikremariam Aba Techan St,/g, 'Elilta Real-estate - 5th floor,');

  // Strip SUPABASE imports
  content = content.replace(/import\s+\{\s*SUPABASE_URL\s*,\s*SUPABASE_ANON_KEY\s*\}\s*from\s*['"][^'"]+['"];/g, '');
  
  // Strip useEffect with loadDynamicContent or similar fetching logic
  content = content.replace(/useEffect\(\(\)\s*=>\s*\{\s*async\s*function\s*(?:loadDynamicContent|loadData|loadLogo|loadPrices)\(\)\s*\{[\s\S]*?load[A-Za-z]+\(\);\s*\},\s*\[\]\);/g, '');

  if (content !== original) {
    fs.writeFileSync(file, content, 'utf8');
    console.log('Updated', file);
  }
}

// Global CSS updates
const cssFile = 'c:\\Users\\hp\\OneDrive\\Documents\\AntiGravity\\next-level-fitness\\app\\globals.css';
let css = fs.readFileSync(cssFile, 'utf8');
css = css.replace(/--color-brand: #6b2f87;/g, '--color-brand: #60715E;');
css = css.replace(/--color-brand-light: #9b5bb5;/g, '--color-brand-light: #7A8E77;');
css = css.replace(/--color-brand-dark: #3c1a49;/g, '--color-brand-dark: #374235;');
css = css.replace(/rgba\(107, 47, 135,/g, 'rgba(96, 113, 94,');
css = css.replace(/--color-bg: #0b0b0b;/g, '--color-bg: #1A1C1A;');
css = css.replace(/--color-surface: #141414;/g, '--color-surface: #222522;');
css = css.replace(/--color-surface-elevated: #1c1c1c;/g, '--color-surface-elevated: #2B2E2B;');
css = css.replace(/--color-primary: #6b2f87;/g, '--color-primary: #60715E;');
css = css.replace(/--color-accent: #9b5bb5;/g, '--color-accent: #7A8E77;');
css = css.replace(/#dab8ec/g, '#D1DCD0'); // text gradient light
css = css.replace(/#b36fd4/g, '#A3B5A1'); // text gradient dark
fs.writeFileSync(cssFile, css, 'utf8');
console.log('Updated CSS');
