"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Check, ArrowRight } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

type PlanType = "gym" | "spa";
type MemberType = "individual" | "couple" | "family";

interface Plan {
  label: string;
  price: number;
  save_text: string;
  features: string[];
  popular: boolean;
  best: boolean;
}

// ─── Real data extracted from the Rue Fitness database ───────────────────────
const ALL_PLANS: Record<PlanType, Record<MemberType, Plan[]>> = {
  gym: {
    individual: [
      {
        label: "Day Pass",
        price: 1000,
        save_text: "",
        features: ["Unlimited Gym Access", "All Gym Equipment", "All Group Classes", "Locker Room Access"],
        popular: false,
        best: false,
      },
      {
        label: "1 Month",
        price: 7560,
        save_text: "",
        features: ["Unlimited Gym Access", "All Gym Equipment", "All Group Classes", "Locker Room Access"],
        popular: false,
        best: false,
      },
      {
        label: "3 Months",
        price: 19958,
        save_text: "Save 12%",
        features: ["Unlimited Gym Access", "All Gym Equipment", "All Group Classes", "Locker Room Access"],
        popular: false,
        best: false,
      },
      {
        label: "6 Months",
        price: 38556,
        save_text: "Save 15%",
        features: ["Unlimited Gym Access", "All Gym Equipment", "All Group Classes", "Locker Room Access", "Expert Trainer Support"],
        popular: true,
        best: false,
      },
      {
        label: "1 Year",
        price: 72576,
        save_text: "Save 20%",
        features: ["Unlimited Gym Access", "All Gym Equipment", "All Group Classes", "Locker Room Access", "Expert Trainer Support"],
        popular: false,
        best: true,
      },
    ],
    couple: [
      {
        label: "Day Pass",
        price: 1800,
        save_text: "",
        features: ["Unlimited Gym Access", "All Gym Equipment", "All Group Classes", "Locker Room Access"],
        popular: false,
        best: false,
      },
      {
        label: "1 Month",
        price: 13608,
        save_text: "",
        features: ["Unlimited Gym Access", "All Gym Equipment", "All Group Classes", "Locker Room Access"],
        popular: false,
        best: false,
      },
      {
        label: "3 Months",
        price: 35924,
        save_text: "Save 12%",
        features: ["Unlimited Gym Access", "All Gym Equipment", "All Group Classes", "Locker Room Access"],
        popular: false,
        best: false,
      },
      {
        label: "6 Months",
        price: 69400,
        save_text: "Save 15%",
        features: ["Unlimited Gym Access", "All Gym Equipment", "All Group Classes", "Locker Room Access", "Expert Trainer Support"],
        popular: true,
        best: false,
      },
      {
        label: "1 Year",
        price: 130636,
        save_text: "Save 20%",
        features: ["Unlimited Gym Access", "All Gym Equipment", "All Group Classes", "Locker Room Access", "Expert Trainer Support"],
        popular: false,
        best: true,
      },
    ],
    family: [
      {
        label: "Day Pass",
        price: 3200,
        save_text: "",
        features: ["Unlimited Gym Access", "All Gym Equipment", "All Group Classes", "Locker Room Access"],
        popular: false,
        best: false,
      },
      {
        label: "1 Month",
        price: 24192,
        save_text: "",
        features: ["Unlimited Gym Access", "All Gym Equipment", "All Group Classes", "Locker Room Access"],
        popular: false,
        best: false,
      },
      {
        label: "3 Months",
        price: 63834,
        save_text: "Save 12%",
        features: ["Unlimited Gym Access", "All Gym Equipment", "All Group Classes", "Locker Room Access"],
        popular: false,
        best: false,
      },
      {
        label: "6 Months",
        price: 123379,
        save_text: "Save 15%",
        features: ["Unlimited Gym Access", "All Gym Equipment", "All Group Classes", "Locker Room Access", "Expert Trainer Support"],
        popular: true,
        best: false,
      },
      {
        label: "1 Year",
        price: 232243,
        save_text: "Save 20%",
        features: ["Unlimited Gym Access", "All Gym Equipment", "All Group Classes", "Locker Room Access", "Expert Trainer Support"],
        popular: false,
        best: true,
      },
    ],
  },
  spa: {
    individual: [
      {
        label: "Day Pass",
        price: 1500,
        save_text: "",
        features: ["Steam & Sauna Access", "Locker Room Access", "Towel Service"],
        popular: false,
        best: false,
      },
      {
        label: "1 Month",
        price: 10000,
        save_text: "",
        features: ["Steam & Sauna Access", "Locker Room Access", "Towel Service"],
        popular: false,
        best: false,
      },
      {
        label: "3 Months",
        price: 27000,
        save_text: "Save 10%",
        features: ["Steam & Sauna Access", "Locker Room Access", "Towel Service", "1 Massage/Month"],
        popular: false,
        best: false,
      },
      {
        label: "6 Months",
        price: 50000,
        save_text: "Save 17%",
        features: ["Steam & Sauna Access", "Locker Room Access", "Towel Service", "2 Massages/Month", "Priority Booking"],
        popular: true,
        best: false,
      },
      {
        label: "1 Year",
        price: 90000,
        save_text: "Save 25%",
        features: ["Steam & Sauna Access", "Locker Room Access", "Towel Service", "3 Massages/Month", "Priority Booking", "VIP Lounge"],
        popular: false,
        best: true,
      },
    ],
    couple: [
      {
        label: "Day Pass",
        price: 2700,
        save_text: "",
        features: ["Steam & Sauna Access", "Locker Room Access", "Towel Service"],
        popular: false,
        best: false,
      },
      {
        label: "1 Month",
        price: 18000,
        save_text: "",
        features: ["Steam & Sauna Access", "Locker Room Access", "Towel Service"],
        popular: false,
        best: false,
      },
      {
        label: "3 Months",
        price: 48600,
        save_text: "Save 10%",
        features: ["Steam & Sauna Access", "Locker Room Access", "Towel Service", "1 Massage/Month"],
        popular: false,
        best: false,
      },
      {
        label: "6 Months",
        price: 90000,
        save_text: "Save 17%",
        features: ["Steam & Sauna Access", "Locker Room Access", "Towel Service", "2 Massages/Month", "Priority Booking"],
        popular: true,
        best: false,
      },
      {
        label: "1 Year",
        price: 162000,
        save_text: "Save 25%",
        features: ["Steam & Sauna Access", "Locker Room Access", "Towel Service", "3 Massages/Month", "Priority Booking", "VIP Lounge"],
        popular: false,
        best: true,
      },
    ],
    family: [
      {
        label: "Day Pass",
        price: 4800,
        save_text: "",
        features: ["Steam & Sauna Access", "Locker Room Access", "Towel Service"],
        popular: false,
        best: false,
      },
      {
        label: "1 Month",
        price: 32000,
        save_text: "",
        features: ["Steam & Sauna Access", "Locker Room Access", "Towel Service"],
        popular: false,
        best: false,
      },
      {
        label: "3 Months",
        price: 86400,
        save_text: "Save 10%",
        features: ["Steam & Sauna Access", "Locker Room Access", "Towel Service", "1 Massage/Month"],
        popular: false,
        best: false,
      },
      {
        label: "6 Months",
        price: 160000,
        save_text: "Save 17%",
        features: ["Steam & Sauna Access", "Locker Room Access", "Towel Service", "2 Massages/Month", "Priority Booking"],
        popular: true,
        best: false,
      },
      {
        label: "1 Year",
        price: 288000,
        save_text: "Save 25%",
        features: ["Steam & Sauna Access", "Locker Room Access", "Towel Service", "3 Massages/Month", "Priority Booking", "VIP Lounge"],
        popular: false,
        best: true,
      },
    ],
  },
};

const PLAN_TYPE_OPTIONS: { key: PlanType; label: string; emoji: string }[] = [
  { key: "gym", label: "Gym Only", emoji: "🏋️" },
  { key: "spa", label: "Gym + Spa", emoji: "♨️" },
];

const MEMBER_TYPE_OPTIONS: { key: MemberType; label: string; emoji: string }[] = [
  { key: "individual", label: "Individual", emoji: "👤" },
  { key: "couple", label: "Couple (2 People)", emoji: "👥" },
  { key: "family", label: "Group / Family (4 People)", emoji: "👨‍👩‍👧‍👦" },
];

export default function PricingPage() {
  const [planType, setPlanType] = useState<PlanType>("gym");
  const [memberType, setMemberType] = useState<MemberType>("individual");

  const plans = ALL_PLANS[planType][memberType];

  return (
    <main className="min-h-screen bg-[#1A1C1A] text-white font-sans selection:bg-[#60715E]/30">
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative h-[55vh] min-h-[420px] flex flex-col items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/pic 2.png"
            alt="Pricing Hero"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/65 to-[#1A1C1A]" />
          <div className="absolute inset-0 bg-[#60715E]/10 mix-blend-multiply" />
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#60715E]/20 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 px-6 max-w-4xl mx-auto pt-20">
          <span className="text-[#7A8E77] text-sm font-bold uppercase tracking-[0.3em] block mb-6">
            Membership Plans
          </span>
          <h1 className="font-black uppercase font-space text-5xl md:text-7xl text-white tracking-tighter leading-none mb-6 drop-shadow-2xl">
            Choose Your{" "}
            <span className="text-[#7A8E77]">Plan</span>
          </h1>
          <p className="text-white/60 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            Elite training, premium facilities. Find the perfect membership for your fitness journey.
          </p>
        </div>
      </section>

      {/* ── PLAN TYPE TOGGLE ── */}
      <section className="bg-[#1A1C1A] pt-12 pb-4">
        <div className="flex items-center justify-center gap-3">
          {PLAN_TYPE_OPTIONS.map(({ key, label, emoji }) => (
            <button
              key={key}
              id={`plan-type-${key}`}
              onClick={() => setPlanType(key)}
              className={`px-7 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all border ${
                planType === key
                  ? "bg-[#60715E] text-white border-[#60715E] shadow-lg shadow-[#60715E]/40"
                  : "bg-white/[0.04] text-white/55 border-white/[0.08] hover:border-[#60715E]/40 hover:text-white"
              }`}
            >
              {emoji}&nbsp;&nbsp;{label}
            </button>
          ))}
        </div>
      </section>

      {/* ── MEMBER TYPE TABS ── */}
      <section className="bg-[#1A1C1A] pb-10">
        <div className="flex items-center justify-center gap-6 flex-wrap px-4">
          {MEMBER_TYPE_OPTIONS.map(({ key, label, emoji }) => (
            <button
              key={key}
              id={`member-type-${key}`}
              onClick={() => setMemberType(key)}
              className={`pb-2 text-xs font-bold uppercase tracking-widest transition-all border-b-2 ${
                memberType === key
                  ? "text-white border-[#60715E]"
                  : "text-white/35 border-transparent hover:text-white/60"
              }`}
            >
              {emoji}&nbsp;&nbsp;{label}
            </button>
          ))}
        </div>
      </section>

      {/* ── PRICING CARDS ── */}
      <section className="bg-[#1A1C1A] pb-28 px-6 relative overflow-hidden">
        {/* ambient glow */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#60715E]/8 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#60715E]/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          {/* plan subtitle */}
          <p className="text-center text-white/40 text-xs uppercase tracking-widest mb-10 font-semibold">
            {planType === "gym" ? "🏋️  Gym Only" : "♨️  Gym + Spa"} &nbsp;·&nbsp;{" "}
            {memberType === "individual"
              ? "👤 Individual"
              : memberType === "couple"
              ? "👥 2 People"
              : "👨‍👩‍👧‍👦 4 People"}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {plans.map((plan, i) => (
              <div
                key={i}
                className={`relative flex flex-col rounded-2xl border p-6 transition-all duration-300 group ${
                  plan.best
                    ? "bg-gradient-to-b from-[#60715E]/30 to-[#374235]/40 border-[#60715E]/60 shadow-2xl shadow-[#60715E]/20 ring-1 ring-[#60715E]/40"
                    : plan.popular
                    ? "bg-gradient-to-b from-[#222522] to-[#1A1C1A] border-[#60715E]/40 shadow-xl shadow-[#60715E]/10"
                    : "bg-[#222522] border-white/[0.07] hover:border-[#60715E]/30 hover:shadow-lg hover:shadow-[#60715E]/10"
                }`}
              >
                {/* badges */}
                {plan.best && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-white text-[#374235] text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow whitespace-nowrap">
                    Best Value
                  </div>
                )}
                {plan.popular && !plan.best && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#60715E] text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-lg shadow-[#60715E]/40 whitespace-nowrap">
                    Most Popular
                  </div>
                )}

                {/* save tag */}
                {plan.save_text && (
                  <div className="text-[10px] font-bold text-[#7A8E77] uppercase tracking-widest mb-1">
                    {plan.save_text}
                  </div>
                )}

                {/* duration label */}
                <div className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-3">
                  {plan.label}
                </div>

                {/* price */}
                <div className="flex items-baseline gap-1 mb-5">
                  <span className="text-white/40 text-[10px] font-bold">ETB</span>
                  <span
                    className={`font-black leading-none text-2xl ${
                      plan.best || plan.popular ? "text-[#7A8E77]" : "text-white"
                    }`}
                  >
                    {plan.price.toLocaleString()}
                  </span>
                  {plan.label !== "Day Pass" && (
                    <span className="text-white/30 text-[10px]">
                      /{plan.label === "1 Month" ? "mo" : plan.label === "3 Months" ? "3mo" : plan.label === "6 Months" ? "6mo" : "yr"}
                    </span>
                  )}
                </div>

                {/* features */}
                <ul className="space-y-2 mb-6 flex-1">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2 text-white/55 text-[11px]">
                      <Check
                        className={`w-3 h-3 shrink-0 mt-0.5 ${
                          plan.popular || plan.best ? "text-[#7A8E77]" : "text-white/25"
                        }`}
                      />
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  className={`w-full py-3 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
                    plan.best
                      ? "bg-[#60715E] hover:bg-[#7A8E77] text-white shadow-lg shadow-[#60715E]/30"
                      : plan.popular
                      ? "bg-[#60715E]/80 hover:bg-[#60715E] text-white"
                      : "bg-white/[0.05] hover:bg-white/10 text-white border border-white/10"
                  }`}
                >
                  Select Plan
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PERKS STRIP ── */}
      <section className="bg-[#222522] border-y border-white/[0.06] py-12 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { emoji: "🔒", label: "No Lock-in Contracts" },
            { emoji: "🎯", label: "Expert Coaching" },
            { emoji: "🏆", label: "Premium Equipment" },
            { emoji: "🔄", label: "Flexible Plans" },
          ].map(({ emoji, label }) => (
            <div key={label} className="flex flex-col items-center gap-2">
              <span className="text-2xl">{emoji}</span>
              <span className="text-white/60 text-xs font-semibold uppercase tracking-widest">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative py-28 px-6 text-center overflow-hidden bg-[#60715E]">
        <div className="absolute inset-0">
          <Image
            src="/Hero.png"
            alt=""
            fill
            className="object-cover opacity-10 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#374235]/60 via-transparent to-[#374235]/60" />
        </div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-1 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-6 font-space text-white drop-shadow-lg leading-tight">
            Not Sure Which
            <br />
            Plan Is Right?
          </h2>
          <p className="text-white/70 mb-10 text-lg max-w-xl mx-auto">
            Visit us for a free consultation and tour of our facility. Our team will help you find the perfect membership.
          </p>
          <Link
            href="/"
            className="group bg-white text-[#374235] hover:bg-slate-100 px-12 py-5 rounded-xl text-base font-black tracking-wider uppercase shadow-2xl transition-all inline-flex items-center gap-3"
          >
            Contact Us
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
