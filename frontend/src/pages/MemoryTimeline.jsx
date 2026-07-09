const timeline = [
  {
    date: "12 Mar 2024",
    title: "Sprint 12 Completed",
    team: "Backend Team",
    desc: "Authentication system upgraded."
  },
  {
    date: "28 Apr 2024",
    title: "RabbitMQ Migration",
    team: "Architecture Team",
    desc: "Reduced latency by 60%."
    
  },
  
  
  {
    date: "10 May 2024",
    title: "Incident #245",
    team: "SRE Team",
    desc: "Database timeout resolved."
  },
  {
    date: "25 May 2024",
    title: "Kubernetes Migration",
    team: "Cloud Team",
    desc: "Zero downtime deployment."
  },
  {
    date: "1 Jun 2024",
    title: "AI Memory Indexed",
    team: "RecallAI",
    desc: "1248 engineering documents indexed."
  }
];

export default function MemoryTimeline() {
  return (
    <div>

      <h1 className="text-4xl font-bold mb-10">
        🧠 Organizational Memory Timeline
      </h1>

      <div className="relative border-l-4 border-blue-500 ml-6">

        {timeline.map((item, index) => (

          <div
            key={index}
            className="mb-10 ml-8 relative"
          >

            <div className="absolute -left-12 w-6 h-6 rounded-full bg-blue-500 border-4 border-slate-900"></div>

            <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 hover:border-blue-500 transition">

              <p className="text-sm text-slate-400">
                {item.date}
              </p>

              <h2 className="text-2xl font-bold mt-2">
                {item.title}
              </h2>

              <p className="text-blue-400 mt-2">
                {item.team}
              </p>

              <p className="text-slate-300 mt-4">
                {item.desc}
              </p>
              <span className="bg-green-600 px-3 py-1 rounded-full text-sm">
SUCCESS
</span>
<span className="bg-red-600 px-3 py-1 rounded-full text-sm">
RESOLVED
</span>
<span className="bg-blue-600 px-3 py-1 rounded-full text-sm">
DEPLOYED
</span>
<span className="bg-purple-600 px-3 py-1 rounded-full text-sm">
INDEXED
</span>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}