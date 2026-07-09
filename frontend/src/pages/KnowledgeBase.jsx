export default function KnowledgeBase() {
  const docs = [
    "Architecture Decisions",
    "Meeting Notes",
    "Incident Reports",
    "Sprint Reports",
    "API Documentation"
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">📚 Knowledge Base</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {docs.map((doc) => (
          <div
            key={doc}
            className="bg-slate-900 p-6 rounded-xl border border-slate-700 hover:border-blue-500 transition"
          >
            <h2 className="text-xl font-semibold">{doc}</h2>

            <p className="text-slate-400 mt-3">
              Click to explore engineering knowledge.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}