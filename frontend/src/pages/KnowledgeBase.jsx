import { useState } from "react";


export default function KnowledgeBase() {
  const [summary, setSummary] = useState("");
const [selectedDoc, setSelectedDoc] = useState("");
  const documents = [
    
    {
      title: "Sprint 18 Report",
      team: "Backend Team",
      category: "Sprint Report",
      decision: "RabbitMQ Migration",
      approved: "Architecture Team",
      reason: "Reduced latency by 60% and improved scalability.",
      summary:"RabbitMQ was selected after Sprint 18. Kafka and Redis Streams were evaluated before final approval. The migration reduced latency by 60% and improved scalability.",
      impact: [
        "60% lower latency",
        "Reliable asynchronous communication",
        "Better scalability"
      ]
    },
    {
      title: "Incident #245",
      team: "SRE Team",
      category: "Incident Report",
      decision: "Database Timeout",
      approved: "SRE Lead",
      reason: "Database connection timeout during peak traffic.",
      summary:"Database timeout occurred during peak traffic. The SRE team introduced monitoring and retry logic, reducing future downtime.",
      impact: [
        "Monitoring Added",
        "Reduced Downtime",
        "Improved Reliability"
      ]
    },
    {
      title: "Kubernetes Migration",
      team: "Cloud Team",
      category: "Architecture",
      decision: "Production Deployment",
      approved: "Cloud Architect",
      reason: "Required zero downtime deployment.",
      summary:"The engineering team migrated to Kubernetes to enable auto-scaling, self-healing and zero-downtime deployments.",
      impact: [
        "Auto Scaling",
        "Self Healing",
        "Zero Downtime"
      ]
    },
    {
      title: "API Documentation",
      team: "Platform Team",
      category: "Documentation",
      decision: "REST API Standard",
      approved: "Tech Lead",
      reason: "Unified API design across services.",
      summary:"REST API standards were unified across all services to improve developer experience and simplify integration.",
      impact: [
        "Easy Integration",
        "Better Developer Experience"
      ]
    }
  ];

  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(documents[0]);

  const filtered = documents.filter((doc) =>
    doc.title.toLowerCase().includes(search.toLowerCase()) ||
    doc.category.toLowerCase().includes(search.toLowerCase()) ||
    doc.decision.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>

      <h1 className="text-4xl font-bold mb-8">
        📚 Knowledge Base
      </h1>

      <input
        type="text"
        placeholder="Search documents..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-4 rounded-xl bg-slate-900 border border-slate-700 mb-8"
      />

      <div className="grid lg:grid-cols-2 gap-8">

        {/* LEFT */}

        <div className="space-y-5">

          {filtered.map((doc, index) => (

            <div
              key={index}
              onClick={() => setSelected(doc)}
              className="cursor-pointer bg-slate-900 border border-slate-700 rounded-xl p-6 hover:border-blue-500 transition"
            >

              <h2 className="text-xl font-bold">
                {doc.title}
              </h2>

              <p className="text-slate-400 mt-2">
                {doc.team}
              </p>

              <span className="inline-block mt-3 px-3 py-1 rounded-full bg-blue-600 text-sm">
                {doc.category}
              </span>

            </div>

          ))}

        </div>

        {/* RIGHT */}

        <div className="bg-slate-900 border border-slate-700 rounded-xl p-8">

          <h2 className="text-3xl font-bold mb-6">
            {selected.title}
          </h2>

          <div className="space-y-5">

            <div>
              <p className="text-slate-400">Owner</p>
              <h3 className="text-xl">{selected.team}</h3>
            </div>

            <div>
              <p className="text-slate-400">Decision</p>
              <h3 className="text-xl">{selected.decision}</h3>
            </div>

            <div>
              <p className="text-slate-400">Approved By</p>
              <h3 className="text-xl">{selected.approved}</h3>
            </div>

            <div>
              <p className="text-slate-400">Reason</p>
              <h3>{selected.reason}</h3>
              {summary && (
  <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

    <div className="bg-slate-900 border border-slate-700 rounded-2xl p-8 w-[650px]">

      <h2 className="text-3xl font-bold text-blue-400 mb-5">
        ✨ AI Summary
      </h2>

      <h3 className="text-xl font-semibold mb-4">
        {selectedDoc}
      </h3>

      <p className="text-slate-300 leading-8">
        {summary}
      </p>

      <div className="mt-6 bg-slate-800 rounded-lg p-4">
        ⏱️ Estimated Reading Time: 30 sec
      </div>

      <button
        onClick={() => setSummary("")}
        className="mt-6 bg-red-600 hover:bg-red-700 px-5 py-3 rounded-lg"
      >
        Close
      </button>

    </div>

  </div>
)}
            </div>

            <div>

              <p className="text-slate-400 mb-3">
                Business Impact
              </p>

              <ul className="space-y-2">
                <button
  onClick={() => {
    setSelectedDoc(selected.title);
    setSummary(selected.summary);
  }}
  className="mt-8 bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg transition"
>
  ✨ AI Summary
</button>

                {selected.impact.map((item, index) => (

                  <li key={index}>
                    ✅ {item}
                  </li>

                ))}

              </ul>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}