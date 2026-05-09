"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Trash2, X, Save, Image as ImageIcon, LayoutGrid } from "lucide-react";

interface GalleryItem { id:string; url:string; alt:string; category:string; }

const CATS = ["All","Training","Classes","Facilities","Events","Members"];
const INITIAL: GalleryItem[] = [
  {id:"1",url:"https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&q=80",alt:"Weight training floor",category:"Facilities"},
  {id:"2",url:"https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80",alt:"Personal training session",category:"Training"},
  {id:"3",url:"https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&q=80",alt:"Group spinning class",category:"Classes"},
  {id:"4",url:"https://images.unsplash.com/photo-1554284126-aa88f22d8b74?w=400&q=80",alt:"CrossFit event",category:"Events"},
  {id:"5",url:"https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=400&q=80",alt:"Member achievement",category:"Members"},
  {id:"6",url:"https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400&q=80",alt:"Yoga session",category:"Classes"},
  {id:"7",url:"https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400&q=80",alt:"Locker rooms",category:"Facilities"},
  {id:"8",url:"https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=400&q=80",alt:"Boxing training",category:"Training"},
];

const BLANK: Omit<GalleryItem,"id"> = {url:"",alt:"",category:"Training"};

export default function GalleryManager() {
  const [items, setItems] = useState<GalleryItem[]>(INITIAL);
  const [catFilter, setCatFilter] = useState("All");
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState<Omit<GalleryItem,"id">>(BLANK);

  const filtered = catFilter==="All" ? items : items.filter(i=>i.category===catFilter);
  const remove = (id:string) => { if(confirm("Remove image?")) setItems(p=>p.filter(i=>i.id!==id)); };
  const save = () => { setItems(p=>[...p,{...form,id:Date.now().toString()}]); setForm(BLANK); setShowAdd(false); };

  return (
    <div className="p-6 md:p-8 space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex gap-2 flex-wrap">
          {CATS.map(c=>(
            <button key={c} onClick={()=>setCatFilter(c)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${catFilter===c?"bg-brand text-white":"bg-white/[0.04] text-white/50 hover:bg-white/[0.08] hover:text-white"}`}>{c}</button>
          ))}
        </div>
        <button onClick={()=>setShowAdd(true)} className="flex items-center gap-2 px-4 py-2 bg-brand/90 hover:bg-brand text-white rounded-lg text-sm font-medium transition-colors">
          <Plus className="w-4 h-4"/>Add Image
        </button>
      </div>

      {filtered.length===0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-white/20">
          <LayoutGrid className="w-10 h-10 mb-3"/><p className="text-sm">No images in this category</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {filtered.map(item=>(
            <motion.div key={item.id} layout initial={{opacity:0,scale:0.95}} animate={{opacity:1,scale:1}} className="relative group rounded-xl overflow-hidden bg-white/[0.03] border border-white/[0.06] aspect-square">
              {item.url ? (
                <img src={item.url} alt={item.alt} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"/>
              ) : (
                <div className="w-full h-full flex items-center justify-center"><ImageIcon className="w-8 h-8 text-white/20"/></div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3">
                <p className="text-white text-xs font-medium line-clamp-1">{item.alt}</p>
                <div className="flex items-center justify-between mt-1.5">
                  <span className="text-white/50 text-[10px] uppercase tracking-widest">{item.category}</span>
                  <button onClick={()=>remove(item.id)} className="p-1 rounded bg-red-500/20 text-red-400 hover:bg-red-500/40 transition-colors"><Trash2 className="w-3 h-3"/></button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {showAdd && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-6" onClick={()=>setShowAdd(false)}>
            <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0,y:20}} className="bg-[#1a1c1a] border border-white/[0.08] rounded-xl w-full max-w-md shadow-2xl" onClick={e=>e.stopPropagation()}>
              <div className="flex items-center justify-between p-6 border-b border-white/[0.06]">
                <h3 className="text-white font-bold">Add Image</h3>
                <button onClick={()=>setShowAdd(false)}><X className="w-5 h-5 text-white/40 hover:text-white transition-colors"/></button>
              </div>
              <div className="p-6 space-y-4">
                <div><label className="text-[10px] uppercase tracking-widest text-white/40 mb-1.5 block">Image URL</label>
                  <input value={form.url} onChange={e=>setForm(p=>({...p,url:e.target.value}))} placeholder="https://..."
                    className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2.5 text-white text-sm outline-none focus:border-brand/40 transition-colors"/>
                </div>
                <div><label className="text-[10px] uppercase tracking-widest text-white/40 mb-1.5 block">Alt Text / Caption</label>
                  <input value={form.alt} onChange={e=>setForm(p=>({...p,alt:e.target.value}))}
                    className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2.5 text-white text-sm outline-none focus:border-brand/40 transition-colors"/>
                </div>
                <div><label className="text-[10px] uppercase tracking-widest text-white/40 mb-1.5 block">Category</label>
                  <select value={form.category} onChange={e=>setForm(p=>({...p,category:e.target.value}))} className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2.5 text-white text-sm outline-none focus:border-brand/40">
                    {CATS.filter(c=>c!=="All").map(c=><option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                {form.url && <div className="rounded-lg overflow-hidden aspect-video bg-white/[0.03]"><img src={form.url} alt="Preview" className="w-full h-full object-cover"/></div>}
                <button onClick={save} className="w-full py-3 bg-brand hover:bg-brand-light text-white rounded-lg text-sm font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2"><Save className="w-4 h-4"/>Add to Gallery</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
