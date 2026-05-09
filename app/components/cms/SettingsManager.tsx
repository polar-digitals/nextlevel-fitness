"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Trash2, X, Save, Megaphone, Globe, Image as ImageIcon, Type, ToggleLeft, ToggleRight } from "lucide-react";

interface Announcement { id:string; message:string; type:"info"|"promo"|"warning"|"success"; is_active:boolean; }
interface Setting { key:string; label:string; value:string; type:"text"|"url"|"image"; }

const INIT_ANNOUNCEMENTS: Announcement[] = [
  {id:"1",message:"🔥 Summer Special: 30% off all memberships this month! Use code SUMMER30",type:"promo",is_active:true},
  {id:"2",message:"New HIIT classes added every Tuesday and Thursday at 6 AM",type:"info",is_active:true},
  {id:"3",message:"Gym will be closed on May 15th for maintenance",type:"warning",is_active:false},
];

const INIT_SETTINGS: Setting[] = [
  {key:"gym_address",label:"Gym Address",value:"Bole Road, Addis Ababa, Ethiopia",type:"text"},
  {key:"gym_phone",label:"Phone Number",value:"+251 911 234 567",type:"text"},
  {key:"gym_email",label:"Email Address",value:"info@nextlevelfitness.et",type:"text"},
  {key:"gym_hours",label:"Opening Hours",value:"Mon-Fri: 5AM-11PM | Sat-Sun: 6AM-9PM",type:"text"},
  {key:"home_hero_image",label:"Hero Image URL",value:"https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200",type:"image"},
  {key:"cta_bg_image",label:"CTA Background URL",value:"https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200",type:"image"},
];

const TYPE_STYLE: Record<string,string> = {
  info:"bg-blue-500/10 text-blue-400 border-blue-500/20",
  promo:"bg-brand/10 text-brand border-brand/20",
  warning:"bg-amber-500/10 text-amber-400 border-amber-500/20",
  success:"bg-green-500/10 text-green-400 border-green-500/20",
};

export default function SettingsManager() {
  const [announcements, setAnnouncements] = useState<Announcement[]>(INIT_ANNOUNCEMENTS);
  const [settings, setSettings] = useState<Setting[]>(INIT_SETTINGS);
  const [tab, setTab] = useState<"announcements"|"site">("announcements");
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState<Omit<Announcement,"id">>({message:"",type:"info",is_active:true});
  const [saved, setSaved] = useState(false);

  const toggleAnnouncement = (id:string) => setAnnouncements(p=>p.map(a=>a.id===id?{...a,is_active:!a.is_active}:a));
  const removeAnnouncement = (id:string) => { if(confirm("Delete?")) setAnnouncements(p=>p.filter(a=>a.id!==id)); };
  const addAnnouncement = () => { setAnnouncements(p=>[...p,{...form,id:Date.now().toString()}]); setForm({message:"",type:"info",is_active:true}); setShowAdd(false); };
  const updateSetting = (key:string, value:string) => setSettings(p=>p.map(s=>s.key===key?{...s,value}:s));
  const saveSettings = () => { setSaved(true); setTimeout(()=>setSaved(false),2500); };

  return (
    <div className="p-6 md:p-8 space-y-6">
      <div className="flex gap-1 bg-white/[0.04] rounded-lg p-1 w-fit">
        <button onClick={()=>setTab("announcements")} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${tab==="announcements"?"bg-brand text-white":"text-white/50 hover:text-white"}`}><Megaphone className="w-4 h-4"/>Announcements</button>
        <button onClick={()=>setTab("site")} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${tab==="site"?"bg-brand text-white":"text-white/50 hover:text-white"}`}><Globe className="w-4 h-4"/>Site Settings</button>
      </div>

      {tab==="announcements" && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button onClick={()=>setShowAdd(true)} className="flex items-center gap-2 px-4 py-2 bg-brand/90 hover:bg-brand text-white rounded-lg text-sm font-medium transition-colors"><Plus className="w-4 h-4"/>Add Announcement</button>
          </div>
          {announcements.map(a=>(
            <div key={a.id} className={`bg-white/[0.03] border rounded-xl p-5 flex items-start gap-4 transition-opacity ${!a.is_active?"opacity-40":""} border-white/[0.06]`}>
              <span className={`text-[10px] font-bold uppercase border px-2 py-1 rounded flex-shrink-0 ${TYPE_STYLE[a.type]}`}>{a.type}</span>
              <p className="flex-1 text-white/80 text-sm">{a.message}</p>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button onClick={()=>toggleAnnouncement(a.id)} className={`transition-colors ${a.is_active?"text-green-400 hover:text-white/40":"text-white/30 hover:text-green-400"}`}>
                  {a.is_active ? <ToggleRight className="w-6 h-6"/> : <ToggleLeft className="w-6 h-6"/>}
                </button>
                <button onClick={()=>removeAnnouncement(a.id)} className="text-white/30 hover:text-red-400 transition-colors"><Trash2 className="w-4 h-4"/></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab==="site" && (
        <div className="space-y-5">
          {settings.map(s=>(
            <div key={s.key}>
              <label className="text-[10px] uppercase tracking-widest text-white/40 mb-1.5 flex items-center gap-1.5 block">
                {s.type==="image"?<ImageIcon className="w-3 h-3"/>:s.type==="url"?<Globe className="w-3 h-3"/>:<Type className="w-3 h-3"/>}
                {s.label}
              </label>
              <input value={s.value} onChange={e=>updateSetting(s.key,e.target.value)}
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2.5 text-white text-sm outline-none focus:border-brand/40 transition-colors"/>
              {s.type==="image"&&s.value&&<div className="mt-2 rounded-lg overflow-hidden h-20 bg-white/[0.03]"><img src={s.value} alt="" className="w-full h-full object-cover opacity-60"/></div>}
            </div>
          ))}
          <button onClick={saveSettings} className={`px-6 py-3 rounded-lg text-sm font-bold uppercase tracking-widest transition-all flex items-center gap-2 ${saved?"bg-green-500/20 text-green-400 border border-green-500/30":"bg-brand hover:bg-brand-light text-white"}`}>
            <Save className="w-4 h-4"/>{saved?"Settings Saved!":"Save Changes"}
          </button>
        </div>
      )}

      <AnimatePresence>
        {showAdd && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-6" onClick={()=>setShowAdd(false)}>
            <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0,y:20}} className="bg-[#1a1c1a] border border-white/[0.08] rounded-xl w-full max-w-md shadow-2xl" onClick={e=>e.stopPropagation()}>
              <div className="flex items-center justify-between p-6 border-b border-white/[0.06]">
                <h3 className="text-white font-bold">New Announcement</h3>
                <button onClick={()=>setShowAdd(false)}><X className="w-5 h-5 text-white/40 hover:text-white transition-colors"/></button>
              </div>
              <div className="p-6 space-y-4">
                <div><label className="text-[10px] uppercase tracking-widest text-white/40 mb-1.5 block">Message</label>
                  <textarea value={form.message} onChange={e=>setForm(p=>({...p,message:e.target.value}))} rows={3}
                    className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2.5 text-white text-sm outline-none focus:border-brand/40 transition-colors resize-none"/>
                </div>
                <div><label className="text-[10px] uppercase tracking-widest text-white/40 mb-1.5 block">Type</label>
                  <select value={form.type} onChange={e=>setForm(p=>({...p,type:e.target.value as any}))} className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2.5 text-white text-sm outline-none focus:border-brand/40">
                    {["info","promo","warning","success"].map(t=><option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={form.is_active} onChange={e=>setForm(p=>({...p,is_active:e.target.checked}))} className="accent-brand"/><span className="text-sm text-white/60">Active immediately</span></label>
                <button onClick={addAnnouncement} className="w-full py-3 bg-brand hover:bg-brand-light text-white rounded-lg text-sm font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2"><Save className="w-4 h-4"/>Publish</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
