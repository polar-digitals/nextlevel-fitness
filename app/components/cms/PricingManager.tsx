"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Pencil, Trash2, X, Save, Star, Crown, Check } from "lucide-react";

interface Plan { id:string; label:string; price:number; save?:string; popular:boolean; best:boolean; features:string[]; plan_type:string; member_type:string; }

const MEMBER_TYPES = ["Individual","Couple","Family"];
const PLAN_TYPES = ["Gym","Spa","Combined"];

const INITIAL: Plan[] = [
  {id:"1",label:"Basic",price:800,save:"",popular:false,best:false,features:["Gym Access","Locker Room","1 Guest Pass/mo"],plan_type:"Gym",member_type:"Individual"},
  {id:"2",label:"Pro",price:1500,save:"Save 20%",popular:true,best:false,features:["Unlimited Gym Access","Personal Trainer (2x/mo)","Nutrition Consultation","Guest Passes Unlimited"],plan_type:"Gym",member_type:"Individual"},
  {id:"3",label:"Elite",price:2500,save:"Best Value",popular:false,best:true,features:["All Pro Features","Daily PT Sessions","Spa Access","Priority Booking","Free Merchandise"],plan_type:"Combined",member_type:"Individual"},
  {id:"4",label:"Couple Basic",price:1400,save:"Save 13%",popular:false,best:false,features:["Gym Access x2","Locker Rooms","2 Guest Passes/mo"],plan_type:"Gym",member_type:"Couple"},
  {id:"5",label:"Couple Pro",price:2600,save:"Save 22%",popular:true,best:false,features:["Unlimited Access x2","PT Sessions (4x/mo)","Couples Yoga","Nutrition Plans"],plan_type:"Gym",member_type:"Couple"},
  {id:"6",label:"Family Pack",price:3500,save:"Best Value",popular:false,best:true,features:["Unlimited Access (up to 5)","Kids Zone Access","2 PT Sessions/mo","All Facilities"],plan_type:"Combined",member_type:"Family"},
];

const BLANK: Omit<Plan,"id"> = {label:"",price:0,save:"",popular:false,best:false,features:[],plan_type:"Gym",member_type:"Individual"};

export default function PricingManager() {
  const [plans, setPlans] = useState<Plan[]>(INITIAL);
  const [memberTab, setMemberTab] = useState("Individual");
  const [editing, setEditing] = useState<Plan|null>(null);
  const [isNew, setIsNew] = useState(false);
  const [form, setForm] = useState<Omit<Plan,"id">>(BLANK);
  const [featInput, setFeatInput] = useState("");

  const filtered = plans.filter(p=>p.member_type===memberTab);
  const openEdit = (p:Plan) => { setEditing(p); setForm({label:p.label,price:p.price,save:p.save||"",popular:p.popular,best:p.best,features:[...p.features],plan_type:p.plan_type,member_type:p.member_type}); setIsNew(false); };
  const openNew = () => { setEditing({id:"__new__",...BLANK,member_type:memberTab}); setForm({...BLANK,member_type:memberTab}); setIsNew(true); };
  const save = () => {
    if(isNew) setPlans(p=>[...p,{...form,id:Date.now().toString()}]);
    else setPlans(p=>p.map(pl=>pl.id===editing!.id?{...editing!,...form}:pl));
    setEditing(null);
  };
  const remove = (id:string) => { if(confirm("Delete plan?")) setPlans(p=>p.filter(pl=>pl.id!==id)); };
  const addFeat = () => { if(featInput.trim()){setForm(p=>({...p,features:[...p.features,featInput.trim()]}));setFeatInput("");} };
  const removeFeat = (i:number) => setForm(p=>({...p,features:p.features.filter((_,idx)=>idx!==i)}));

  return (
    <div className="p-6 md:p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex gap-1 bg-white/[0.04] rounded-lg p-1">
          {MEMBER_TYPES.map(t=>(
            <button key={t} onClick={()=>setMemberTab(t)} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${memberTab===t?"bg-brand text-white":"text-white/50 hover:text-white"}`}>{t}</button>
          ))}
        </div>
        <button onClick={openNew} className="flex items-center gap-2 px-4 py-2 bg-brand/90 hover:bg-brand text-white rounded-lg text-sm font-medium transition-colors">
          <Plus className="w-4 h-4"/>Add Plan
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(p=>(
          <div key={p.id} className={`relative bg-white/[0.03] border rounded-xl p-6 group hover:bg-white/[0.05] transition-colors ${p.popular?"border-brand/40":"border-white/[0.06]"}`}>
            {p.popular && <div className="absolute -top-3 left-4"><span className="bg-brand text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full flex items-center gap-1"><Star className="w-3 h-3 fill-current"/>Popular</span></div>}
            {p.best && <div className="absolute -top-3 right-4"><span className="bg-amber-500 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full flex items-center gap-1"><Crown className="w-3 h-3 fill-current"/>Best Value</span></div>}
            <div className="mb-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-white font-bold text-lg">{p.label}</p>
                  <p className="text-brand text-xs uppercase tracking-widest">{p.plan_type}</p>
                </div>
                <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={()=>openEdit(p)} className="p-1.5 rounded bg-white/5 text-white/40 hover:text-white hover:bg-white/10 transition-colors"><Pencil className="w-3.5 h-3.5"/></button>
                  <button onClick={()=>remove(p.id)} className="p-1.5 rounded bg-white/5 text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-colors"><Trash2 className="w-3.5 h-3.5"/></button>
                </div>
              </div>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-3xl font-bold text-white">{p.price.toLocaleString()}</span>
                <span className="text-white/40 text-sm">ETB/mo</span>
              </div>
              {p.save && <span className="text-green-400 text-xs font-medium">{p.save}</span>}
            </div>
            <ul className="space-y-2">
              {p.features.map((f,i)=>(
                <li key={i} className="flex items-center gap-2 text-sm text-white/60"><Check className="w-3.5 h-3.5 text-brand flex-shrink-0"/>{f}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {editing && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-6" onClick={()=>setEditing(null)}>
            <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0,y:20}} className="bg-[#1a1c1a] border border-white/[0.08] rounded-xl w-full max-w-md shadow-2xl max-h-[90vh] overflow-y-auto" onClick={e=>e.stopPropagation()}>
              <div className="flex items-center justify-between p-6 border-b border-white/[0.06]">
                <h3 className="text-white font-bold">{isNew?"Add Plan":"Edit Plan"}</h3>
                <button onClick={()=>setEditing(null)}><X className="w-5 h-5 text-white/40 hover:text-white transition-colors"/></button>
              </div>
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="text-[10px] uppercase tracking-widest text-white/40 mb-1.5 block">Label</label>
                    <input value={form.label} onChange={e=>setForm(p=>({...p,label:e.target.value}))} className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2.5 text-white text-sm outline-none focus:border-brand/40 transition-colors"/>
                  </div>
                  <div><label className="text-[10px] uppercase tracking-widest text-white/40 mb-1.5 block">Price (ETB)</label>
                    <input type="number" value={form.price} onChange={e=>setForm(p=>({...p,price:+e.target.value}))} className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2.5 text-white text-sm outline-none focus:border-brand/40 transition-colors"/>
                  </div>
                </div>
                <div><label className="text-[10px] uppercase tracking-widest text-white/40 mb-1.5 block">Save Badge (optional)</label>
                  <input value={form.save||""} onChange={e=>setForm(p=>({...p,save:e.target.value}))} placeholder="e.g. Save 20%" className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2.5 text-white text-sm outline-none focus:border-brand/40 transition-colors"/>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="text-[10px] uppercase tracking-widest text-white/40 mb-1.5 block">Plan Type</label>
                    <select value={form.plan_type} onChange={e=>setForm(p=>({...p,plan_type:e.target.value}))} className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2.5 text-white text-sm outline-none focus:border-brand/40">
                      {PLAN_TYPES.map(t=><option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <div><label className="text-[10px] uppercase tracking-widest text-white/40 mb-1.5 block">Member Type</label>
                    <select value={form.member_type} onChange={e=>setForm(p=>({...p,member_type:e.target.value}))} className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2.5 text-white text-sm outline-none focus:border-brand/40">
                      {MEMBER_TYPES.map(t=><option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={form.popular} onChange={e=>setForm(p=>({...p,popular:e.target.checked}))} className="accent-brand"/><span className="text-sm text-white/60">Popular</span></label>
                  <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={form.best} onChange={e=>setForm(p=>({...p,best:e.target.checked}))} className="accent-brand"/><span className="text-sm text-white/60">Best Value</span></label>
                </div>
                <div><label className="text-[10px] uppercase tracking-widest text-white/40 mb-1.5 block">Features</label>
                  <div className="space-y-1.5 mb-2">
                    {form.features.map((f,i)=>(
                      <div key={i} className="flex items-center gap-2 bg-white/[0.03] rounded-lg px-3 py-2">
                        <Check className="w-3 h-3 text-brand flex-shrink-0"/><span className="flex-1 text-white/70 text-sm">{f}</span>
                        <button onClick={()=>removeFeat(i)} className="text-white/30 hover:text-red-400"><X className="w-3 h-3"/></button>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input value={featInput} onChange={e=>setFeatInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addFeat()} placeholder="Add a feature…" className="flex-1 bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2 text-white text-sm outline-none focus:border-brand/40 transition-colors"/>
                    <button onClick={addFeat} className="px-3 py-2 bg-brand/20 text-brand rounded-lg hover:bg-brand/30 transition-colors text-sm font-medium">Add</button>
                  </div>
                </div>
                <button onClick={save} className="w-full py-3 bg-brand hover:bg-brand-light text-white rounded-lg text-sm font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2"><Save className="w-4 h-4"/>Save Plan</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
