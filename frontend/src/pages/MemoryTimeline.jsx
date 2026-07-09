const timeline = [
  {
    date: "Sprint 18",
    title: "High Latency Detected",
    description:
      "The engineering team observed increased response time during peak traffic."
  },
  {
    date: "Sprint 18",
    title: "Architecture Discussion",
    description:
      "Multiple solutions including Redis optimization and RabbitMQ were evaluated."
  },
  {
    date: "Sprint 18",
    title: "RabbitMQ Selected",
    description:
      "RabbitMQ was chosen because it reduced latency by 60% and improved scalability."
  },
  {
    date: "Sprint 19",
    title: "Deployment Completed",
    description:
      "Migration completed successfully with improved system performance."
  }
];

export default function MemoryTimeline() {
  return (
    <div className="mt-10">
      <h2 className="text-3xl font-bold mb-8">🧠 Memory Timeline</h2>

      <div className="space-y-6">
        {timeline.map((item, index) => (
          <div
            key={index}
            className="bg-slate-900 border border-slate-700 rounded-xl p-6 hover:border-blue-500 transition"
          >
            <p className="text-blue-400 font-semibold">{item.date}</p>

            <h3 className="text-xl font-bold mt-2">{item.title}</h3>

            <p className="text-slate-400 mt-3">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}