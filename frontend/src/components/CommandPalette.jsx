import { useEffect, useState } from "react";

export default function CommandPalette() {

  const [open, setOpen] = useState(false);

  useEffect(() => {

    const handleKey = (e) => {

      if (e.ctrlKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      }

      if (e.key === "Escape") {
        setOpen(false);
      }

    };

    window.addEventListener("keydown", handleKey);

    return () => window.removeEventListener("keydown", handleKey);

  }, []);

  if (!open) return null;

  return (

    <div className="fixed inset-0 bg-black/60 flex items-start justify-center pt-28 z-50">

      <div className="bg-slate-900 w-[650px] rounded-xl border border-slate-700">

        <input
  type="text"
  placeholder="🔍 Search organizational memory..."
  className="w-full p-5 bg-transparent border-b border-slate-700 outline-none text-white placeholder:text-slate-400 caret-blue-500"
/>  
        <div className="p-3">

          <div className="p-4 rounded-lg cursor-pointer text-white hover:bg-slate-800 hover:text-blue-400 transition-all">
  📄 Search Documents
</div>
<div className="p-4 rounded-lg cursor-pointer text-white hover:bg-slate-800 hover:text-blue-400 transition-all">
  🧠 Search Decisions
</div>

         <div className="p-4 rounded-lg cursor-pointer text-white hover:bg-slate-800 hover:text-blue-400 transition-all">
  🚨 Search Incidents
</div>

          <div className="p-4 rounded-lg cursor-pointer text-white hover:bg-slate-800 hover:text-blue-400 transition-all">
  📅 Memory Timeline
</div>

         <div className="p-4 rounded-lg cursor-pointer text-white hover:bg-slate-800 hover:text-blue-400 transition-all">
  📊 Open Analytics
</div>


        </div>

      </div>

    </div>
    

  );

}