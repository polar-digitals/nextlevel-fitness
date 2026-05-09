const fs = require('fs');
let content = fs.readFileSync('c:\\Users\\hp\\OneDrive\\Documents\\AntiGravity\\next-level-fitness\\app\\page.tsx', 'utf8');

// 1. Update trainers
content = content.replace(/const FALLBACK_TRAINERS = \[[\s\S]*?\];/, `const FALLBACK_TRAINERS = [
  {
    name: "Mahi",
    role: "COACH (Fitness Instructor)",
    desc: "International Experience: Dubai & Ajman Gym Certified Trainer. Functional Training & Lifestyle Coaching.",
    initials: "MH",
    img: "/photo_2026-05-09_08-39-40.jpg"
  },
  {
    name: "Coach Eskew",
    role: "The Champ",
    desc: "International Bodybuilder & Trainer Achievements: 2-Time Mr. Ethiopia Champion. IFBB Pro Athlete. Certified Professional Fitness Trainer. Contest Prep & Advanced Muscle Building.",
    initials: "CE",
    img: "/photo_2026-05-09_08-39-52.jpg"
  }
];

const PRICING_PLANS = [
  {
    label: "Basic Plan",
    price: 3000,
    features: ["Access to gym floor", "Cardio equipment", "Locker room access", "1 Group class/month"],
  },
  {
    label: "Pro Plan",
    price: 5000,
    popular: true,
    features: ["Full gym access", "All group classes", "Sauna & Steam", "1 PT session/month"],
  },
  {
    label: "Elite Plan",
    price: 8000,
    best: true,
    save: "Save 15%",
    features: ["Unlimited everything", "4 PT sessions/month", "Towel service", "Nutrition plan"],
  }
];
`);

// 2. Update heading
content = content.replace(/{settings.hero_heading \|\| "Train\\nWith\\nPurpose."}/, '{settings.hero_heading || "UNLEASH\\nYOUR\\nPOWER."}');

// 3. Update images
content = content.replace(/settings.hero_image \|\| "\/hero-gym.png"/g, 'settings.hero_image || "/photo_2026-05-09_08-39-01.jpg"');
content = content.replace(/settings.about_image \|\| "\/About.png"/g, 'settings.about_image || "/photo_2026-05-09_08-39-32.jpg"');

// 4. Inject Pricing Section
const pricingSection = `
      {/* ── PRICING SECTION ── */}
      <section className="py-28 bg-surface relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <span className="text-brand-light text-sm font-bold uppercase tracking-[0.25em] block mb-4">
              Membership Plans
            </span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight font-space text-white">
              Choose Your Plan
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {PRICING_PLANS.map((plan, i) => (
              <div
                key={i}
                className={\`relative flex flex-col rounded-2xl border p-8 transition-all \${
                  plan.best
                    ? "bg-gradient-to-b from-brand/30 to-brand-dark/40 border-brand/60 shadow-2xl shadow-brand/25 ring-1 ring-brand/40 scale-105 z-10"
                    : plan.popular
                    ? "bg-gradient-to-b from-[#1e1028] to-[#150e1a] border-brand/40 shadow-xl shadow-brand/15"
                    : "bg-[#0b0b0b] border-white/[0.07] hover:border-brand/30"
                }\`}
              >
                {plan.best && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-white text-brand-dark text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow whitespace-nowrap">
                    Best Value
                  </div>
                )}
                {plan.popular && !plan.best && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-brand text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg shadow-brand/40 whitespace-nowrap">
                    Most Popular
                  </div>
                )}
                {plan.save && (
                  <div className="text-xs font-bold text-brand-light uppercase tracking-widest mb-1">
                    {plan.save}
                  </div>
                )}
                <div className="text-xs font-bold uppercase tracking-widest text-white/40 mb-2">
                  {plan.label}
                </div>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-white/40 text-xs font-bold">ETB</span>
                  <span className={\`font-black leading-none text-4xl \${plan.best || plan.popular ? "text-brand-light" : "text-white"}\`}>
                    {plan.price.toLocaleString()}
                  </span>
                  <span className="text-white/40 text-xs">/mo</span>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2 text-white/60 text-sm">
                      <Check className={\`w-4 h-4 shrink-0 mt-0.5 \${plan.popular || plan.best ? "text-brand-light" : "text-white/25"}\`} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/pricing" className={\`w-full text-center block py-4 rounded-xl text-xs font-bold uppercase tracking-widest transition-all \${
                  plan.best
                    ? "bg-brand hover:bg-brand-light text-white shadow-lg shadow-brand/30"
                    : plan.popular
                    ? "bg-brand/80 hover:bg-brand text-white"
                    : "bg-white/[0.05] hover:bg-white/10 text-white border border-white/10"
                }\`}>
                  Select Plan
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. TESTIMONIALS ── */}
`;

content = content.replace(/\{\/\* ── 6\. TESTIMONIALS ── \*\/\}/, pricingSection);

// Make sure to add `Check` to lucide-react imports if not there
if (!content.includes('Check,')) {
  content = content.replace(/Activity\s*\n\}\s*from\s*"lucide-react";/, 'Activity,\n  Check\n} from "lucide-react";');
}

fs.writeFileSync('c:\\Users\\hp\\OneDrive\\Documents\\AntiGravity\\next-level-fitness\\app\\page.tsx', content, 'utf8');
console.log("Updated app/page.tsx");
