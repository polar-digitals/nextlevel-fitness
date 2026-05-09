const fs = require('fs');
const files = [
  'c:\\Users\\hp\\OneDrive\\Documents\\AntiGravity\\next-level-fitness\\app\\staff\\page.tsx',
  'c:\\Users\\hp\\OneDrive\\Documents\\AntiGravity\\next-level-fitness\\app\\services\\page.tsx',
  'c:\\Users\\hp\\OneDrive\\Documents\\AntiGravity\\next-level-fitness\\app\\pricing\\page.tsx',
  'c:\\Users\\hp\\OneDrive\\Documents\\AntiGravity\\next-level-fitness\\app\\components\\StaffPortal.tsx',
  'c:\\Users\\hp\\OneDrive\\Documents\\AntiGravity\\next-level-fitness\\app\\components\\AnnouncementBanner.tsx',
  'c:\\Users\\hp\\OneDrive\\Documents\\AntiGravity\\next-level-fitness\\app\\classes\\page.tsx',
  'c:\\Users\\hp\\OneDrive\\Documents\\AntiGravity\\next-level-fitness\\app\\about\\page.tsx'
];

for (let file of files) {
  if (!fs.existsSync(file)) continue;
  let content = fs.readFileSync(file, 'utf8');

  // Strip anything that looks like `const res = await fetch(\`\${SUPABASE_URL}...`
  content = content.replace(/import\s*\{\s*[^}]*SUPABASE_URL[^}]*\s*\}\s*from\s*['"][^'"]+['"];?/g, '');
  
  // For files that have a useEffect that fetches from Supabase
  // We'll just regex out the contents of the useEffect to be empty
  content = content.replace(/useEffect\s*\(\s*\(\)\s*=>\s*\{\s*async\s*function\s*load\w+\s*\(\)\s*\{[\s\S]*?load\w+\(\);\s*\}\s*,\s*\[\]\s*\);?/g, 'useEffect(() => {}, []);');

  // Also remove Promise.all fetches in some files like `classes/page.tsx`
  content = content.replace(/const\s+\[[a-zA-Z0-9_,\s]+\]\s*=\s*await\s+Promise\.all\(\s*\[[\s\S]*?\]\s*\);?/g, '');

  fs.writeFileSync(file, content, 'utf8');
}
console.log("Cleaned Supabase from files");
