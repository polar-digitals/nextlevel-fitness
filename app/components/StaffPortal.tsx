"use client";
import { motion } from "motion/react";
import {
  Shield, Mail, Eye, EyeOff, RefreshCw, LogIn, LogOut,
  AlertCircle, Calendar, Clock, Users, Image as ImageIcon, Tag, Megaphone, Home
} from "lucide-react";
import { useState } from "react";
import { createClient } from "@supabase/supabase-js";
import dynamic from "next/dynamic";

// CMS Sections loaded dynamically to keep the shell bundle small
const BookingsManager  = dynamic(() => import("./cms/BookingsManager"),  { ssr:false, loading: () => <Loader/> });
const ClassesManager   = dynamic(() => import("./cms/ClassesManager"),   { ssr:false, loading: () => <Loader/> });
const TrainersManager  = dynamic(() => import("./cms/TrainersManager"),  { ssr:false, loading: () => <Loader/> });
const GalleryManager   = dynamic(() => import("./cms/GalleryManager"),   { ssr:false, loading: () => <Loader/> });
const PricingManager   = dynamic(() => import("./cms/PricingManager"),   { ssr:false, loading: () => <Loader/> });
const SettingsManager  = dynamic(() => import("./cms/SettingsManager"),  { ssr:false, loading: () => <Loader/> });

const Loader = () => (
  <div className="flex items-center justify-center py-24">
    <RefreshCw className="w-5 h-5 text-brand animate-spin"/>
  </div>
);

// Supabase client (used for auth only)
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export interface BrandConfig {
  logoSrc: string;
  brandNameNode: React.ReactNode;
  brandTitle?: string;
}

type Section = "bookings" | "classes" | "trainers" | "gallery" | "pricing" | "settings";

const NAV: { id: Section; label: string; icon: React.ElementType; badge?: number }[] = [
  { id:"bookings",  label:"Bookings",    icon: Calendar  },
  { id:"classes",   label:"Classes",     icon: Clock     },
  { id:"trainers",  label:"Trainers",    icon: Users     },
  { id:"gallery",   label:"Gallery",     icon: ImageIcon },
  { id:"pricing",   label:"Pricing",     icon: Tag       },
  { id:"settings",  label:"Settings",    icon: Megaphone },
];

/* ─── Login Screen ─────────────────────────────────────────────────────────── */
const StaffLogin = ({ onLogin, brand }: { onLogin: () => void; brand?: BrandConfig }) => {
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [showPw,   setShowPw]   = useState(false);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState("");

  const handleLogin = async () => {
    if (!email || !password) { setError("Please enter your credentials."); return; }
    setLoading(true); setError("");

    const { error: authErr } = await supabase.auth.signInWithPassword({ email, password });
    if (authErr) { setError(authErr.message || "Invalid credentials."); setLoading(false); }
    else { onLogin(); }
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] flex flex-col items-center justify-center px-6">
      <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:0.6}} className="w-full max-w-md">
        <div className="flex items-center justify-center mb-12">
          {brand ? (
            <span className="text-white font-black text-xl tracking-[0.15em] uppercase font-space drop-shadow-md">{brand.brandNameNode}</span>
          ) : (
            <span className="text-white font-bold text-xl tracking-widest uppercase">Admin</span>
          )}
        </div>

        <div className="bg-[#161616] border border-white/[0.07] rounded-2xl p-10 shadow-2xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-brand/20 flex items-center justify-center">
              <Shield className="w-5 h-5 text-brand"/>
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">Staff Portal</h1>
              <p className="text-white/40 text-xs uppercase tracking-widest">Secure Access</p>
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 text-red-400 text-sm mb-6 p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
              <AlertCircle className="w-4 h-4 flex-shrink-0"/>{error}
            </div>
          )}

          <div className="space-y-4 mb-6">
            <div>
              <label className="text-xs uppercase tracking-widest text-white/40 mb-2 block">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30"/>
                <input type="email" placeholder="your@email.com" value={email} onChange={e=>setEmail(e.target.value)}
                  onKeyDown={e=>e.key==="Enter"&&handleLogin()}
                  className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg pl-10 pr-4 py-3.5 text-white text-sm outline-none focus:border-brand/40 transition-colors placeholder-white/20"/>
              </div>
            </div>
            <div>
              <label className="text-xs uppercase tracking-widest text-white/40 mb-2 block">Password</label>
              <div className="relative">
                <Shield className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30"/>
                <input type={showPw?"text":"password"} placeholder="••••••••" value={password} onChange={e=>setPassword(e.target.value)}
                  onKeyDown={e=>e.key==="Enter"&&handleLogin()}
                  className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg pl-10 pr-12 py-3.5 text-white text-sm outline-none focus:border-brand/40 transition-colors placeholder-white/20"/>
                <button onClick={()=>setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors">
                  {showPw ? <EyeOff className="w-4 h-4"/> : <Eye className="w-4 h-4"/>}
                </button>
              </div>
            </div>
          </div>

          <button onClick={handleLogin} disabled={loading}
            className="w-full py-4 bg-brand hover:bg-brand-light text-white rounded-xl transition-all duration-300 uppercase tracking-widest text-xs font-bold disabled:opacity-50 flex items-center justify-center gap-2">
            {loading ? <><RefreshCw className="w-4 h-4 animate-spin"/>Authenticating…</> : <><LogIn className="w-4 h-4"/>Sign In</>}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

/* ─── CMS Dashboard Shell ───────────────────────────────────────────────────── */
const CMSDashboard = ({ onLogout, onHome, brand }: { onLogout: () => void; onHome: () => void; brand?: BrandConfig }) => {
  const [active, setActive] = useState<Section>("bookings");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const logout = async () => { await supabase.auth.signOut(); onLogout(); };

  const SECTION_TITLES: Record<Section,string> = {
    bookings:"Bookings & Appointments", classes:"Class Schedule", trainers:"Trainer Profiles",
    gallery:"Media Gallery", pricing:"Pricing Plans", settings:"Announcements & Settings",
  };

  return (
    <div className="min-h-screen bg-[#0b0b0b] flex flex-col">
      {/* Top Bar */}
      <header className="bg-[#111] border-b border-white/[0.06] px-5 py-3.5 flex items-center justify-between z-20 relative">
        <div className="flex items-center gap-4">
          <button onClick={()=>setSidebarOpen(o=>!o)} className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/[0.05] transition-colors lg:hidden">
            <div className="space-y-1"><div className="w-4 h-0.5 bg-current"/><div className="w-4 h-0.5 bg-current"/><div className="w-4 h-0.5 bg-current"/></div>
          </button>
          {brand ? (
            <div>
              <span className="text-white font-black text-base tracking-[0.12em] uppercase font-space">{brand.brandNameNode}</span>
              <p className="text-white/30 text-[10px] uppercase tracking-widest">CMS Dashboard</p>
            </div>
          ) : (
            <span className="text-white font-bold tracking-widest">Dashboard</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={onHome} className="hidden md:flex items-center gap-1.5 px-3 py-1.5 text-xs uppercase tracking-widest text-white/50 hover:text-white border border-white/[0.08] hover:border-white/20 rounded-lg transition-colors">
            <Home className="w-3.5 h-3.5"/>Exit
          </button>
          <button onClick={logout} className="flex items-center gap-1.5 px-3 py-1.5 text-xs uppercase tracking-widest text-white/50 hover:text-white border border-white/[0.08] hover:border-white/20 rounded-lg bg-white/[0.02] transition-colors">
            <LogOut className="w-3.5 h-3.5"/>Sign Out
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className={`${sidebarOpen?"w-56":"w-0 overflow-hidden"} lg:w-56 bg-[#111] border-r border-white/[0.06] flex-shrink-0 transition-all duration-300 flex flex-col`}>
          <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto pt-4">
            {NAV.map(n => {
              const Icon = n.icon;
              const isActive = active === n.id;
              return (
                <button key={n.id} onClick={()=>{ setActive(n.id); setSidebarOpen(false); }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${isActive ? "bg-brand/15 text-brand border border-brand/20" : "text-white/40 hover:text-white hover:bg-white/[0.04]"}`}>
                  <Icon className="w-4 h-4 flex-shrink-0"/>
                  <span>{n.label}</span>
                  {n.badge && <span className="ml-auto bg-brand/20 text-brand text-[10px] font-bold px-1.5 py-0.5 rounded-full">{n.badge}</span>}
                </button>
              );
            })}
          </nav>
          <div className="p-3 border-t border-white/[0.06]">
            <div className="flex items-center gap-2.5 px-3 py-2">
              <div className="w-7 h-7 rounded-full bg-brand/20 flex items-center justify-center flex-shrink-0">
                <Shield className="w-3.5 h-3.5 text-brand"/>
              </div>
              <div className="min-w-0">
                <p className="text-white text-xs font-medium truncate">Admin</p>
                <p className="text-white/30 text-[10px] truncate">Staff Portal</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto bg-[#0d0d0d]">
          <div className="border-b border-white/[0.04] px-6 md:px-8 py-5">
            <h2 className="text-white font-bold text-xl">{SECTION_TITLES[active]}</h2>
          </div>
          <motion.div key={active} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:0.2}}>
            {active==="bookings"  && <BookingsManager/>}
            {active==="classes"   && <ClassesManager/>}
            {active==="trainers"  && <TrainersManager/>}
            {active==="gallery"   && <GalleryManager/>}
            {active==="pricing"   && <PricingManager/>}
            {active==="settings"  && <SettingsManager/>}
          </motion.div>
        </main>
      </div>
    </div>
  );
};

/* ─── Root Staff Page ───────────────────────────────────────────────────────── */
export const StaffPage = ({ onClose, brand }: { onClose: () => void; brand?: BrandConfig }) => {
  const [auth, setAuth] = useState(false);
  if (!auth) return <StaffLogin onLogin={() => setAuth(true)} brand={brand}/>;
  return <CMSDashboard onLogout={() => setAuth(false)} onHome={onClose} brand={brand}/>;
};

export default StaffPage;
