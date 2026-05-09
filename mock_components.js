const fs = require('fs');

// Booking.tsx
const bookingFile = 'c:\\Users\\hp\\OneDrive\\Documents\\AntiGravity\\next-level-fitness\\app\\components\\Booking.tsx';
let booking = fs.readFileSync(bookingFile, 'utf8');
booking = booking.replace(/import\s*\{\s*supabase\s*\}\s*from\s*['"]\.\/StaffPortal['"];?/g, '');
booking = booking.replace(/const\s*\{\s*error\s*\}\s*=\s*await\s*supabase[\s\S]*?if\s*\(error\)\s*throw\s*error;/g, 'await new Promise(r => setTimeout(r, 1000));');
fs.writeFileSync(bookingFile, booking, 'utf8');

// AnnouncementBanner.tsx
const bannerFile = 'c:\\Users\\hp\\OneDrive\\Documents\\AntiGravity\\next-level-fitness\\app\\components\\AnnouncementBanner.tsx';
let banner = fs.readFileSync(bannerFile, 'utf8');
banner = banner.replace(/import\s*\{\s*[^}]*SUPABASE_URL[^}]*\s*\}\s*from\s*['"][^'"]+['"];?/g, '');
banner = banner.replace(/try\s*\{\s*const\s*response\s*=\s*await\s*fetch\([\s\S]*?\}[\s\S]*?finally\s*\{/g, 'try { setAnnouncement(null); } finally {');
fs.writeFileSync(bannerFile, banner, 'utf8');

console.log("Mocked booking and banner");
