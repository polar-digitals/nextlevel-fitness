"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Pencil, Trash2, X, Save, User, Instagram, Linkedin } from "lucide-react";

interface Trainer { id:string; name:string; specialty:string; bio:string; instagram:string; linkedin:string; image:string; }

const INITIAL: Trainer[] = [
  {id:"1",name:"Coach Abebe Girma",specialty:"HIIT & CrossFit",bio:"10+ years transforming athletes. National weightlifting champion and certified strength coach.",instagram:"@abebe.coach",linkedin:"abebe-girma",image:"https://api.dicebear.com/7.x/avataaars/svg?seed=Abebe"},
  {id:"2",name:"Trainer Sara Haile",specialty:"Yoga & Pilates",bio:"Certified yoga instructor with training in Bali. Specializes in flexibility and mindfulness.",instagram:"@sara.yoga",linkedin:"sara-haile",image:"https://api.dicebear.com/7.x/avataaars/svg?seed=Sara"},
  {id:"3",name:"Coach Yonas Tadesse",specialty:"Boxing & Martial Arts",bio:"Former national boxing champion. 8 years of coaching elite fighters and beginners alike.",instagram:"@yonas.boxing",linkedin:"yonas-tadesse",image:"https://api.dicebear.com/7.x/avataaars/svg?seed=Yonas"},
  {id:"4",name:"Trainer Marta Alemu",specialty:"Nutrition & Body Sculpt",bio:"Certified nutritionist and personal trainer. Helps clients achieve sustainable fitness results.",instagram:"@marta.fit",linkedin:"marta-alemu",image:"https://api.dicebear.com/7.x/avataaars/svg?seed=Marta"},
];

const BLANK: Omit<Trainer,"id"> = {name:"",specialty:"",bio:"",instagram:"",linkedin:"",image:""};

export default function TrainersManager() {
  const [trainers, setTrainers] = useState<Trainer[]>(INITIAL);
  const [editing, setEditing] = useState<Trainer|null>(null);
  const [isNew, setIsNew] = useState(false);
  const [form, setForm] = useState<Omit<Trainer,"id">>(BLANK);

  const openEdit = (t:Trainer) => { setEditing(t); setForm({name:t.name,specialty:t.specialty,bio:t.bio,instagram:t.instagram,linkedin:t.linkedin,image:t.image}); setIsNew(false); };
  const openNew = () => { setEditing({id:"__new__",...BLANK}); setForm(BLANK); setIsNew(true); };
  const save = () => {
    if(isNew) setTrainers(p=>[...p,{...form,id:Date.now().toString()}]);
    else setTrainers(p=>p.map(t=>t.id===editing!.id?{...editing!,...form}:t));
    setEditing(null);
  };
  const remove = (id:string) => { if(confirm("Remove trainer?")) setTrainers(p=>p.filter(t=>t.id!==id)); };

  return (
    <div className="p-6 md:p-8 space-y-6">
      <div className="flex justify-end">
        <button onClick={openNew} className="flex items-center gap-2 px-4 py-2 bg-brand/90 hover:bg-brand text-white rounded-lg text-sm font-medium transition-colors">
          <Plus className="w-4 h-4"/>Add Trainer
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {trainers.map(t=>(
          <div key={t.id} className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-5 flex items-start gap-4 group hover:bg-white/[0.05] transition-colors">
            <div className="w-14 h-14 rounded-full bg-brand/20 flex items-center justify-center overflow-hidden flex-shrink-0">
              {t.image ? <img src={t.image} alt={t.name} className="w-full h-full object-cover"/> : <User className="w-7 h-7 text-brand"/>}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-bold text-white">{t.name}</p>
                  <p className="text-brand text-xs font-medium mt-0.5">{t.specialty}</p>
                </div>
                <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                  <button onClick={()=>openEdit(t)} className="p-1.5 rounded bg-white/5 text-white/40 hover:text-white hover:bg-white/10 transition-colors"><Pencil className="w-3.5 h-3.5"/></button>
                  <button onClick={()=>remove(t.id)} className="p-1.5 rounded bg-white/5 text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-colors"><Trash2 className="w-3.5 h-3.5"/></button>
                </div>
              </div>
              <p className="text-white/40 text-sm mt-2 line-clamp-2">{t.bio}</p>
              <div className="flex gap-3 mt-3">
                {t.instagram && <span className="flex items-center gap-1 text-white/30 text-xs hover:text-brand transition-colors cursor-pointer"><Instagram className="w-3 h-3"/>{t.instagram}</span>}
                {t.linkedin && <span className="flex items-center gap-1 text-white/30 text-xs hover:text-brand transition-colors cursor-pointer"><Linkedin className="w-3 h-3"/>{t.linkedin}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {editing && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-6" onClick={()=>setEditing(null)}>
            <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0,y:20}} className="bg-[#1a1c1a] border border-white/[0.08] rounded-xl w-full max-w-md shadow-2xl" onClick={e=>e.stopPropagation()}>
              <div className="flex items-center justify-between p-6 border-b border-white/[0.06]">
                <h3 className="text-white font-bold">{isNew?"Add Trainer":"Edit Trainer"}</h3>
                <button onClick={()=>setEditing(null)}><X className="w-5 h-5 text-white/40 hover:text-white transition-colors"/></button>
              </div>
              <div className="p-6 space-y-4">
                {([["Name","name"],["Specialty","specialty"],["Instagram Handle","instagram"],["LinkedIn","linkedin"],["Avatar Image URL","image"]] as const).map(([label,key])=>(
                  <div key={key}><label className="text-[10px] uppercase tracking-widest text-white/40 mb-1.5 block">{label}</label>
                    <input value={(form as any)[key]} onChange={e=>setForm(p=>({...p,[key]:e.target.value}))}
                      className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2.5 text-white text-sm outline-none focus:border-brand/40 transition-colors"/>
                  </div>
                ))}
                <div><label className="text-[10px] uppercase tracking-widest text-white/40 mb-1.5 block">Bio</label>
                  <textarea value={form.bio} onChange={e=>setForm(p=>({...p,bio:e.target.value}))} rows={3}
                    className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2.5 text-white text-sm outline-none focus:border-brand/40 transition-colors resize-none"/>
                </div>
                <button onClick={save} className="w-full py-3 bg-brand hover:bg-brand-light text-white rounded-lg text-sm font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2"><Save className="w-4 h-4"/>Save Trainer</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
