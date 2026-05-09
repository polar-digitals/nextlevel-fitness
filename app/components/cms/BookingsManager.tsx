"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, CheckSquare, XSquare, Trash2, Phone, Mail, MessageSquare, RefreshCw, Search, X } from "lucide-react";

interface Appointment {
  id: string; created_at: string; service: string; date: string; time: string;
  name: string; phone: string; email: string; notes: string;
  status: "pending" | "confirmed" | "cancelled";
}

const MOCK: Appointment[] = [
  { id:"1", created_at: new Date().toISOString(), service:"Personal Training", date: new Date().toISOString().split("T")[0], time:"9:00 AM", name:"Helen Tadesse", phone:"+251 911 222 333", email:"helen@example.com", notes:"First session, upper body focus.", status:"confirmed" },
  { id:"2", created_at: new Date(Date.now()-3600000).toISOString(), service:"Spinning Class", date: new Date().toISOString().split("T")[0], time:"11:00 AM", name:"Dawit Bekele", phone:"+251 922 333 444", email:"dawit@example.com", notes:"", status:"pending" },
  { id:"3", created_at: new Date(Date.now()-86400000).toISOString(), service:"HIIT Training", date: new Date(Date.now()+86400000).toISOString().split("T")[0], time:"6:00 AM", name:"Sara Haile", phone:"+251 933 111 222", email:"sara@example.com", notes:"Knee issue - avoid jumping.", status:"pending" },
  { id:"4", created_at: new Date(Date.now()-172800000).toISOString(), service:"Yoga Session", date: new Date(Date.now()-86400000).toISOString().split("T")[0], time:"8:00 AM", name:"Yonas Girma", phone:"+251 944 555 666", email:"yonas@example.com", notes:"", status:"cancelled" },
  { id:"5", created_at: new Date(Date.now()-259200000).toISOString(), service:"Strength & Conditioning", date: new Date(Date.now()+172800000).toISOString().split("T")[0], time:"5:00 PM", name:"Marta Alemu", phone:"+251 955 777 888", email:"marta@example.com", notes:"Competition prep.", status:"confirmed" },
];

const STATUS_STYLE: Record<string,string> = {
  pending: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  confirmed: "bg-green-500/10 text-green-400 border-green-500/20",
  cancelled: "bg-red-500/10 text-red-400 border-red-500/20",
};

export default function BookingsManager() {
  const [data, setData] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all"|"pending"|"confirmed"|"cancelled"|"today">("all");
  const [selected, setSelected] = useState<Appointment|null>(null);
  const today = new Date().toISOString().split("T")[0];

  useEffect(() => { setTimeout(() => { setData(MOCK); setLoading(false); }, 600); }, []);

  const update = (id:string, status: Appointment["status"]) => setData(p => p.map(a => a.id===id ? {...a,status} : a));
  const remove = (id:string) => { if(confirm("Delete booking?")) { setData(p => p.filter(a=>a.id!==id)); setSelected(null); }};

  const filtered = data.filter(a => {
    const matchF = filter==="all" ? true : filter==="today" ? a.date===today : a.status===filter;
    const q = search.toLowerCase();
    return matchF && (!q || a.name.toLowerCase().includes(q) || a.service.toLowerCase().includes(q) || a.email.toLowerCase().includes(q));
  });

  const stats = { total:data.length, today:data.filter(a=>a.date===today).length, pending:data.filter(a=>a.status==="pending").length, confirmed:data.filter(a=>a.status==="confirmed").length, cancelled:data.filter(a=>a.status==="cancelled").length };

  return (
    <div className="p-6 md:p-8 space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {([["Total",stats.total,"all","brand"],["Today",stats.today,"today","blue-400"],["Pending",stats.pending,"pending","amber-400"],["Confirmed",stats.confirmed,"confirmed","green-400"],["Cancelled",stats.cancelled,"cancelled","red-400"]] as const).map(([label,val,f,c])=>(
          <button key={label} onClick={()=>setFilter(f as typeof filter)} className={`bg-white/[0.03] border rounded-xl p-4 text-left transition-all hover:bg-white/[0.06] ${filter===f?"border-brand/40 bg-brand/5":"border-white/[0.06]"}`}>
            <p className="text-2xl font-bold text-white">{val}</p>
            <p className="text-white/40 text-xs uppercase tracking-widest mt-0.5">{label}</p>
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30"/>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by name, service or email…"
          className="w-full bg-white/[0.03] border border-white/[0.06] rounded-lg pl-9 pr-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-brand/40 transition-colors"/>
      </div>

      {/* Table */}
      <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20"><RefreshCw className="w-5 h-5 text-brand animate-spin"/></div>
        ) : filtered.length===0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-white/30">
            <Calendar className="w-10 h-10 mb-3"/><p className="text-sm">No bookings found</p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead><tr className="border-b border-white/[0.05] bg-white/[0.02]">
              {["Member","Service","Date & Time","Status","Actions"].map(h=>(
                <th key={h} className="text-left px-5 py-3.5 text-[10px] uppercase tracking-widest text-white/30 font-semibold">{h}</th>
              ))}
            </tr></thead>
            <tbody className="divide-y divide-white/[0.04]">
              {filtered.map(a=>(
                <motion.tr key={a.id} initial={{opacity:0}} animate={{opacity:1}} onClick={()=>setSelected(a)} className={`hover:bg-white/[0.03] transition-colors cursor-pointer ${a.date===today?"bg-brand/[0.04]":""}`}>
                  <td className="px-5 py-3.5"><p className="font-medium text-white">{a.name}</p><p className="text-white/40 text-xs">{a.email}</p></td>
                  <td className="px-5 py-3.5 text-white/70">{a.service}</td>
                  <td className="px-5 py-3.5 text-white/60 text-xs">{a.date} · {a.time}</td>
                  <td className="px-5 py-3.5"><span className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest border rounded ${STATUS_STYLE[a.status]}`}>{a.status}</span></td>
                  <td className="px-5 py-3.5" onClick={e=>e.stopPropagation()}>
                    <div className="flex gap-2">
                      {a.status!=="confirmed"&&<button onClick={()=>update(a.id,"confirmed")} className="p-1.5 rounded bg-green-500/10 text-green-400 hover:bg-green-500/20 transition-colors"><CheckSquare className="w-3.5 h-3.5"/></button>}
                      {a.status!=="cancelled"&&<button onClick={()=>update(a.id,"cancelled")} className="p-1.5 rounded bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"><XSquare className="w-3.5 h-3.5"/></button>}
                      <button onClick={()=>remove(a.id)} className="p-1.5 rounded bg-white/5 text-white/30 hover:text-red-400 hover:bg-red-500/10 transition-colors"><Trash2 className="w-3.5 h-3.5"/></button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-6" onClick={()=>setSelected(null)}>
            <motion.div initial={{opacity:0,scale:0.95,y:20}} animate={{opacity:1,scale:1,y:0}} exit={{opacity:0,scale:0.95,y:20}} className="bg-[#1a1c1a] border border-white/[0.08] rounded-xl max-w-md w-full shadow-2xl" onClick={e=>e.stopPropagation()}>
              <div className="flex items-start justify-between p-6 border-b border-white/[0.06]">
                <div><p className="text-white/40 text-xs uppercase tracking-widest mb-1">Booking Details</p><h3 className="text-xl font-bold text-white">{selected.name}</h3></div>
                <button onClick={()=>setSelected(null)} className="text-white/30 hover:text-white transition-colors"><X className="w-5 h-5"/></button>
              </div>
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/[0.03] rounded-lg p-3"><p className="text-white/40 text-[10px] uppercase tracking-widest mb-1">Service</p><p className="text-white text-sm font-medium">{selected.service}</p></div>
                  <div className="bg-white/[0.03] rounded-lg p-3"><p className="text-white/40 text-[10px] uppercase tracking-widest mb-1">Status</p><span className={`text-xs font-bold uppercase border px-2 py-0.5 rounded ${STATUS_STYLE[selected.status]}`}>{selected.status}</span></div>
                  <div className="bg-white/[0.03] rounded-lg p-3"><p className="text-white/40 text-[10px] uppercase tracking-widest mb-1">Date</p><p className="text-white text-sm">{selected.date}</p></div>
                  <div className="bg-white/[0.03] rounded-lg p-3"><p className="text-white/40 text-[10px] uppercase tracking-widest mb-1">Time</p><p className="text-white text-sm">{selected.time}</p></div>
                </div>
                <div className="space-y-2.5 text-sm text-white/60">
                  <div className="flex items-center gap-2.5"><Phone className="w-4 h-4 text-brand flex-shrink-0"/>{selected.phone}</div>
                  <div className="flex items-center gap-2.5"><Mail className="w-4 h-4 text-brand flex-shrink-0"/>{selected.email}</div>
                  {selected.notes && <div className="flex items-start gap-2.5"><MessageSquare className="w-4 h-4 text-brand flex-shrink-0 mt-0.5"/><span>{selected.notes}</span></div>}
                </div>
                <div className="flex gap-2 pt-2">
                  {selected.status!=="confirmed"&&<button onClick={()=>{update(selected.id,"confirmed");setSelected({...selected,status:"confirmed"});}} className="flex-1 py-2.5 bg-green-500/10 text-green-400 border border-green-500/20 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-green-500/20 transition-colors flex items-center justify-center gap-1.5"><CheckSquare className="w-3.5 h-3.5"/>Confirm</button>}
                  {selected.status!=="cancelled"&&<button onClick={()=>{update(selected.id,"cancelled");setSelected({...selected,status:"cancelled"});}} className="flex-1 py-2.5 bg-red-500/10 text-red-400 border border-red-500/20 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-red-500/20 transition-colors flex items-center justify-center gap-1.5"><XSquare className="w-3.5 h-3.5"/>Cancel</button>}
                  <button onClick={()=>remove(selected.id)} className="py-2.5 px-3 bg-white/5 text-white/30 border border-white/10 rounded-lg hover:text-red-400 hover:bg-red-500/10 transition-colors"><Trash2 className="w-4 h-4"/></button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
