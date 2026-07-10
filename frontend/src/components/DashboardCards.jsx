const cards = [
  {
    title: "Knowledge Base",
    value: "1,248",
    subtitle: "Engineering Records",
  },
  {
    title: "Memory Hits",
    value: "92%",
    subtitle: "Context Retrieved",
  },
  {
    title: "Cost Saved",
    value: "$3,420",
    subtitle: "Using cascadeflow",
  },
  {
    title: "AI Accuracy",
    value: "97%",
    subtitle: "Response Confidence",
  },
];

export default function DashboardCards() {
 
  return (
    
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">
      {cards.map((card) => (
        <div
          key={card.title}
          className="bg-slate-900 rounded-2xl p-6 border border-slate-800 hover:border-blue-500 transition"
        >
          <p className="text-slate-400 text-sm">{card.title}</p>

          <h2 className="text-3xl font-bold mt-3">{card.value}</h2>

          <p className="text-green-400 text-sm mt-2">
            {card.subtitle}
          </p>
        </div>
      ))}
    </div>
  );
}