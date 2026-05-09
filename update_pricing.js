const fs = require('fs');

// 1. Update app/page.tsx to remove PRICING_PLANS and the section
let homeContent = fs.readFileSync('c:\\Users\\hp\\OneDrive\\Documents\\AntiGravity\\next-level-fitness\\app\\page.tsx', 'utf8');

homeContent = homeContent.replace(/const PRICING_PLANS = \[[\s\S]*?\];/g, '');
homeContent = homeContent.replace(/\{\/\* ── PRICING SECTION ── \*\/\}\s*<section className="py-28 bg-surface relative overflow-hidden">[\s\S]*?<\/section>/g, '');

fs.writeFileSync('c:\\Users\\hp\\OneDrive\\Documents\\AntiGravity\\next-level-fitness\\app\\page.tsx', homeContent, 'utf8');
console.log('Removed pricing from homepage');

// 2. Update app/pricing/page.tsx
let pricingContent = fs.readFileSync('c:\\Users\\hp\\OneDrive\\Documents\\AntiGravity\\next-level-fitness\\app\\pricing\\page.tsx', 'utf8');

const MOCK_PLANS = `const MOCK_DB_PLANS = [
  {
    plan_type: "gym", member_type: "individual", label: "Basic Individual", price: 2500,
    features: ["Full gym floor access", "Free WiFi", "Locker room access", "Standard equipment"], popular: true
  },
  {
    plan_type: "gym", member_type: "couple", label: "Couple Plan", price: 4500, save: "Save 10%",
    features: ["Full gym floor access", "Free WiFi", "Locker room access", "Standard equipment", "1 Free PT Session"], best: true
  },
  {
    plan_type: "gym", member_type: "family", label: "Family Plan (4 Pax)", price: 8000, save: "Save 20%",
    features: ["Full gym floor access", "Free WiFi", "Locker room access", "Standard equipment", "Group classes included"]
  },
  {
    plan_type: "spa", member_type: "individual", label: "Premium Individual", price: 4000,
    features: ["All gym features", "Sauna & Steam room", "Jacuzzi access", "Towel service"], popular: true
  },
  {
    plan_type: "spa", member_type: "couple", label: "Premium Couple", price: 7000, save: "Save 12.5%",
    features: ["All gym features", "Sauna & Steam room", "Jacuzzi access", "Towel service", "Couples Massage (1/month)"], best: true
  },
  {
    plan_type: "spa", member_type: "family", label: "Premium Family (4 Pax)", price: 12000, save: "Save 25%",
    features: ["All gym features", "Sauna & Steam room", "Jacuzzi access", "Towel service", "Priority booking"]
  }
];`;

// Inject mock plans
if (!pricingContent.includes('MOCK_DB_PLANS')) {
  pricingContent = pricingContent.replace(/type MemberType = "individual" \| "couple" \| "family";/, `type MemberType = "individual" | "couple" | "family";\n\n${MOCK_PLANS}`);
}

// Replace useState initialization
pricingContent = pricingContent.replace(/const \[dbPlans, setDbPlans\] = useState<any\[\]>\(\[\]\);/, 'const [dbPlans, setDbPlans] = useState<any[]>(MOCK_DB_PLANS);');

// Remove useEffect fetch logic
pricingContent = pricingContent.replace(/useEffect\(\(\) => \{[\s\S]*?\}, \[\]\);/g, 'useEffect(() => {}, []);');

// Remove Supabase import
pricingContent = pricingContent.replace(/import \{ SUPABASE_URL, SUPABASE_ANON_KEY \} from "\.\.\/components\/StaffPortal";/g, '');

fs.writeFileSync('c:\\Users\\hp\\OneDrive\\Documents\\AntiGravity\\next-level-fitness\\app\\pricing\\page.tsx', pricingContent, 'utf8');
console.log('Updated pricing page with mock DB plans');
