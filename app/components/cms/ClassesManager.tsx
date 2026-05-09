"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Pencil, Trash2, X, Save, Clock } from "lucide-react";

interface ClassItem { id:string; day:string; time:string; activity:string; trainer:string; session:string; bookable:boolean; special:boolean; }

const DAYS = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
const SESSIONS = ["Morning","Afternoon","Evening"];

const INITIAL: ClassItem[] = [
  {id:"1",day:"Monday",time:"6:00 AM",activity:"HIIT Bootcamp",trainer:"Coach Abebe",session:"Morning",bookable:true,special:false},
  {id:"2",day:"Monday",time:"7:00 PM",activity:"Strength & Conditioning",trainer:"Coach Sara",session:"Evening",bookable:true,special:false},
  {id:"3",day:"Wednesday",time:"6:30 AM",activity:"Yoga Flow",trainer:"Trainer Marta",session:"Morning",bookable:true,special:false},
  {id:"4",day:"Wednesday",time:"6:00 PM",activity:"Spinning",trainer:"Coach Abebe",session:"Evening",bookable:true,special:true},
  {id:"5",day:"Friday",time:"7:00 AM",activity:"CrossFit",trainer:"Coach Yonas",session:"Morning",bookable:true,special:false},
  {id:"6",day:"Saturday",time:"9:00 AM",activity:"Pilates",trainer:"Trainer Marta",session:"Morning",bookable:true,special:false},
  {id:"7",day:"Saturday",time:"5:00 PM",activity:"Boxing",trainer:"Coach Abebe",session:"Evening",bookable:false,special:true},
];

const BLANK: Omit<ClassItem,"id"> = {day:"Monday",time:"",activity:"",trainer:"",session:"Morning",bookable:true,special:false};

export default function ClassesManager() {
  const [classes, setClasses] = useState<ClassItem[]>(INITIAL);
  const [dayFilter, setDayFilter] = useState("All");
  const [editing, setEditing] = useState<ClassItem|null>(null);
  const [isNew, setIsNew] = useState(false);
  const [form, setForm] = useState<Omit<ClassItem,"id">>(BLANK);

  const filtered = dayFilter==="All" ? classes : classes.filter(c=>c.day===dayFilter);
  const grouped = SESSIONS.map(s=>({ session:s, items: filtered.filter(c=>c.session===s) })).filter(g=>g.items.length>0);

  const openEdit = (c:ClassItem) => { setEditing(c); setForm({day:c.day,time:c.time,activity:c.activity,trainer:c.trainer,session:c.session,bookable:c.bookable,special:c.special}); setIsNew(false); };
  const openNew = () => { setEditing({id:"__new__",...BLANK}); setForm(BLANK); setIsNew(true); };
  const save = () => {
    if(isNew) setClasses(p=>[...p,{...form,id:Date.now().toString()}]);
    else setClasses(p=>p.map(c=>c.id===editing!.id?{...editing!,...form}:c));
    setEditing(null);
  };
  const remove = (id:string) => { if(confirm("Delete class?")) setClasses(p=>p.filter(c=>c.id!==id)); };

  return (
    <div className="p-6 md:p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex gap-2 flex-wrap">
          {["All",...DAYS].map(d=>(
            <button key={d} onClick={()=>setDayFilter(d)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${dayFilter===d?"bg-brand text-white":"bg-white/[0.04] text-white/50 hover:bg-white/[0.08] hover:text-white"}`}>{d}</button>
          ))}
        </div>
        <button onClick={openNew} className="flex items-center gap-2 px-4 py-2 bg-brand/90 hover:bg-brand text-white rounded-lg text-sm font-medium transition-colors">
          <Plus className="w-4 h-4"/>Add Class
        </button>
      </div>

      {grouped.map(g=>(
        <div key={g.session}>
          <p className="text-xs uppercase tracking-widest text-white/30 mb-3 flex items-center gap-2"><Clock className="w-3 h-3"/>{g.session}</p>
          <div className="space-y-2">
            {g.items.map(c=>(
              <div key={c.id} className="bg-white/[0.03] border border-white/[0.06] rounded-xl px-5 py-4 flex items-center justify-between hover:bg-white/[0.05] transition-colors group">
                <div className="flex items-center gap-4">
                  <div className="text-center min-w-[60px]"><p className="text-brand font-bold text-sm">{c.time}</p><p className="text-white/30 text-[10px]">{c.day}</p></div>
                  <div>
                    <p className="text-white font-medium">{c.activity} {c.special && <span className="ml-2 text-[10px] bg-brand/20 text-brand border border-brand/30 px-1.5 py-0.5 rounded uppercase tracking-widest">Special</span>}</p>
                    <p className="text-white/40 text-sm">{c.trainer}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className={`text-[10px] px-2 py-0.5 rounded border ${c.bookable?"bg-green-500/10 text-green-400 border-green-500/20":"bg-white/5 text-white/30 border-white/10"}`}>{c.bookable?"Bookable":"Closed"}</span>
                  <button onClick={()=>openEdit(c)} className="p-1.5 rounded bg-white/5 text-white/40 hover:text-white hover:bg-white/10 transition-colors"><Pencil className="w-3.5 h-3.5"/></button>
                  <button onClick={()=>remove(c.id)} className="p-1.5 rounded bg-white/5 text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-colors"><Trash2 className="w-3.5 h-3.5"/></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <AnimatePresence>
        {editing && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-6" onClick={()=>setEditing(null)}>
            <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0,y:20}} className="bg-[#1a1c1a] border border-white/[0.08] rounded-xl w-full max-w-md shadow-2xl" onClick={e=>e.stopPropagation()}>
              <div className="flex items-center justify-between p-6 border-b border-white/[0.06]">
                <h3 className="text-white font-bold">{isNew?"Add Class":"Edit Class"}</h3>
                <button onClick={()=>setEditing(null)}><X className="w-5 h-5 text-white/40 hover:text-white transition-colors"/></button>
              </div>
              <div className="p-6 space-y-4">
                {[["Activity","activity","text"],["Trainer","trainer","text"],["Time","time","text"]].map(([label,key,type])=>(
                  <div key={key}><label className="text-[10px] uppercase tracking-widest text-white/40 mb-1.5 block">{label}</label>
                    <input type={type} value={(form as any)[key]} onChange={e=>setForm(p=>({...p,[key]:e.target.value}))}
                      className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2.5 text-white text-sm outline-none focus:border-brand/40 transition-colors"/>
                  </div>
                ))}
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="text-[10px] uppercase tracking-widest text-white/40 mb-1.5 block">Day</label>
                    <select value={form.day} onChange={e=>setForm(p=>({...p,day:e.target.value}))} className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2.5 text-white text-sm outline-none focus:border-brand/40">
                      {DAYS.map(d=><option key={d} value={d}>{d}</option>)}
                    </select>
                  </div>
                  <div><label className="text-[10px] uppercase tracking-widest text-white/40 mb-1.5 block">Session</label>
                    <select value={form.session} onChange={e=>setForm(p=>({...p,session:e.target.value}))} className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2.5 text-white text-sm outline-none focus:border-brand/40">
                      {SESSIONS.map(s=><option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={form.bookable} onChange={e=>setForm(p=>({...p,bookable:e.target.checked}))} className="accent-brand"/><span className="text-sm text-white/60">Bookable</span></label>
                  <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={form.special} onChange={e=>setForm(p=>({...p,special:e.target.checked}))} className="accent-brand"/><span className="text-sm text-white/60">Special Event</span></label>
                </div>
                <button onClick={save} className="w-full py-3 bg-brand hover:bg-brand-light text-white rounded-lg text-sm font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2"><Save className="w-4 h-4"/>Save Class</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
