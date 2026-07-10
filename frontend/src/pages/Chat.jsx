import { useState } from "react";
import axios from "axios";
import jsPDF from "jspdf";

export default function Chat() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [decision, setDecision] = useState(null);
  const [step, setStep] = useState(0);
  const [showReasoning, setShowReasoning] = useState(false);
  const [routeInfo, setRouteInfo] = useState(null);
  const [listening, setListening] = useState(false);
  const [selectedNode, setSelectedNode] = useState(null);
 const suggestions = [
  "Why was RabbitMQ selected?",
  "Explain Incident #245",
  "Why Kubernetes?",
  "Microservices architecture",
  "Deployment strategy",
  "Architecture decisions"
];

  const askAI = async () => {
   if (!question.trim()) return;

    setLoading(true);
    setStep(1);

setTimeout(() => setStep(2), 300);

setTimeout(() => setStep(3), 700);

setTimeout(() => setStep(4), 1100);

setTimeout(() => setStep(5), 1500); 

setLoading(false);
setStep(0);
    setAnswer("");
    setDecision(null);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/ai/ask",
        { question }
      );

      setTimeout(() => {
        const q = question.toLowerCase();

        if (
          q.includes("rabbitmq") ||
          q.includes("queue") ||
          q.includes("latency")
        ) {
          setDecision({
            
            title: "RabbitMQ Migration",
            approved: "Backend Architecture Team",
            reason: "Reduced latency by 60% and improved scalability.",
            alternatives: "Kafka, Redis Streams",
            impact: [
              "60% lower latency",
              "Better scalability",
              "Reliable asynchronous communication",
              "Improved peak traffic handling",
            ],
            
          });
          setRouteInfo({
  complexity: "Medium",
  model: "Groq Llama 3",
  reason: "Fast response for engineering queries",
  latency: "0.7 sec",
  cost: "$0.002"
});
        } else if (
          q.includes("incident") ||
          q.includes("245") ||
          q.includes("database")
        ) {
          setDecision({
            title: "Incident #245 Resolution",
            approved: "SRE Team",
            reason: "Database timeout during peak traffic.",
            alternatives: "Increase DB resources, Query Optimization",
            impact: [
              "Issue resolved",
              "Monitoring added",
              "Reduced downtime",
              "Improved reliability",
            ],
          });
          setRouteInfo({
  complexity: "Low",
  model: "Groq Llama 3",
  reason: "Historical incident retrieval",
  latency: "0.5 sec",
  cost: "$0.001"
});
        } else if (
          q.includes("kubernetes") ||
          q.includes("k8s")
        )
         {
          setDecision({
            title: "Kubernetes Migration",
            approved: "Cloud Engineering Team",
            reason: "Auto Scaling & Zero Downtime Deployment",
            alternatives: "Docker Swarm",
            impact: [
              "Auto Scaling",
              "Self Healing",
              "Zero Downtime",
              "Simplified Deployment",
            ],
          });
          setRouteInfo({
  complexity: "High",
  model: "OpenAI GPT-4",
  reason: "Complex architecture reasoning",
  latency: "1.4 sec",
  cost: "$0.012"
});
        } else if (
          q.includes("microservice") ||
          q.includes("microservices")
        ) {
          setDecision({
            title: "Microservices Migration",
            approved: "Architecture Team",
            reason: "Independent deployment and scalability.",
            alternatives: "Continue Monolith",
            impact: [
              "Independent services",
              "Faster releases",
              "Easy maintenance",
              "Higher scalability",
            ],
          });
        }

        setAnswer(res.data.answer);
        setShowReasoning(true);
        setLoading(false);
      }, 1500);
    } catch (err) {
      console.log(err);
      setAnswer("Something went wrong!");
      setLoading(false);
    }
  };
  const exportPDF = () => {
  const doc = new jsPDF();

  doc.setFontSize(20);
  doc.text("RecallAI Response", 20, 20);

  doc.setFontSize(12);

  doc.text("Question:", 20, 40);
  doc.text(question || "-", 20, 50);

  doc.text("Answer:", 20, 70);

  const lines = doc.splitTextToSize(answer || "-", 170);
  doc.text(lines, 20, 80);

  doc.save("RecallAI_Response.pdf");
};
const startVoiceSearch = () => {

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert("Speech Recognition is not supported in this browser.");
    return;
  }

  const recognition = new SpeechRecognition();

  recognition.lang = "en-US";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  setListening(true);

  recognition.start();

  recognition.onresult = (event) => {
  const transcript = event.results[0][0].transcript;

  setQuestion(transcript);
  setListening(false);

  setTimeout(() => {
    askAI();
  }, 300);
};

  recognition.onerror = () => {
    setListening(false);
  };

  recognition.onend = () => {
    setListening(false);
  };
};

  return (
    <div className="mt-10 max-w-4xl">
      <h2 className="text-3xl font-bold mb-6">AI Chat</h2>
      <div className="mb-6">

  <p className="text-gray-400 mb-3">
    💡 Suggested Questions
  </p>

  <div className="flex flex-wrap gap-3">

    {suggestions.map((item, index) => (

      <button
        key={index}
        onClick={() => setQuestion(item)}
        className="px-4 py-2 rounded-full bg-slate-800 border border-slate-700 hover:bg-blue-600 transition"
      >
        {item}
      </button>

    ))}

  </div>

</div>

      <textarea
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Ask RecallAI..."
        rows="4"
        className="w-full p-4 rounded-xl bg-slate-800 text-white border border-slate-700"
      />
     <div className="mt-3 flex gap-3">

  <button
    onClick={startVoiceSearch}
    className={`px-5 py-3 rounded-xl transition ${
      listening
        ? "bg-red-600 animate-pulse"
        : "bg-purple-600 hover:bg-purple-700"
    }`}
  >
    {listening ? "🎙 Listening..." : "🎤 Voice Search"}
  </button>

</div>

      <button
        onClick={askAI}
        disabled={loading}
        className="mt-4 px-6 py-3 bg-blue-600 rounded-xl hover:bg-blue-700 disabled:bg-gray-600"
      >
        {loading ? "Thinking..." : "Ask RecallAI"}
      </button>

     {loading && (
  <div className="mt-6 bg-slate-900 border border-slate-700 rounded-xl p-6">

    <h3 className="text-xl font-bold text-blue-400 mb-5">
      🧠 RecallAI Memory Retrieval
    </h3>

    <div className="space-y-4">

      <div className={step>=1 ? "text-green-400" : "text-gray-500"}>
        {step>=1 ? "✅" : "⏳"} Question Received
      </div>

      <div className={step>=2 ? "text-green-400" : "text-gray-500"}>
        {step>=2 ? "✅" : "⏳"} Searching Knowledge Base
      </div>

      <div className={step>=3 ? "text-green-400" : "text-gray-500"}>
        {step>=3 ? "✅" : "⏳"} Found 4 Engineering Documents
      </div>

      <div className={step>=4 ? "text-green-400" : "text-gray-500"}>
        {step>=4 ? "✅" : "⏳"} Analyzing Historical Decisions
      </div>

      <div className={step>=5 ? "text-green-400" : "text-gray-500"}>
        {step>=5 ? "✅" : "⏳"} Generating AI Response
        
      </div>

    </div>

  </div>
)}

      {answer && (
        <div className="mt-8 space-y-6">

          <div className="bg-slate-900 rounded-xl border border-slate-700 p-6">
            <h3 className="text-xl font-bold mb-4">
              🤖 AI Response
            </h3>

          <p className="whitespace-pre-line text-slate-300">
  {answer}
</p>

<div className="mt-6 flex gap-3">

  <button
    onClick={exportPDF}
    className="bg-green-600 hover:bg-green-700 px-5 py-3 rounded-xl"
  >
    📥 Export PDF
  </button>

  <button
    onClick={() => navigator.clipboard.writeText(answer)}
    className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-xl"
  >
    📋 Copy
  </button>

</div>




            
          </div>
          

          <div className="grid md:grid-cols-3 gap-4">

            <div className="bg-slate-900 p-5 rounded-xl border border-slate-700">
              <h4 className="text-blue-400 font-semibold">
                🧠 Memory Match
              </h4>

              <p className="text-3xl font-bold mt-3">
                4 Documents
              </p>
            </div>

           <div className="bg-slate-900 p-5 rounded-xl border border-slate-700">
  <div className="flex justify-between items-center">
    <h4 className="text-green-400 font-semibold">
      ✅ Confidence
    </h4>

    <span className="text-2xl font-bold text-white">
      96%
    </span>
  </div>

  <div className="w-full bg-slate-700 rounded-full h-3 mt-4">
    <div
      className="bg-gradient-to-r from-green-400 to-green-600 h-3 rounded-full transition-all duration-700"
      style={{ width: "96%" }}
    ></div>
  </div>

  <p className="text-sm text-gray-400 mt-2">
    High confidence based on organizational memory.
  </p>
</div>

            <div className="bg-slate-900 p-5 rounded-xl border border-slate-700">
              <h4 className="text-yellow-400 font-semibold">
                ⚡ Response Time
              </h4>

              <p className="text-3xl font-bold mt-3">
                0.7s
              </p>
            </div>

          </div>

          <div className="bg-slate-900 rounded-xl border border-slate-700 p-6">

            <h3 className="text-xl font-bold mb-5">
              📚 Memory Sources
            </h3>
            {showReasoning && (

<div className="bg-slate-900 rounded-xl border border-purple-600 p-6 mt-6">

<h3 className="text-2xl font-bold text-purple-400 mb-6">
🧠 AI Reasoning Path
</h3>

<div className="space-y-5">

<div className="flex items-center gap-4">
<span className="text-2xl">📄</span>
<p>Architecture Decision Document</p>
</div>

<div className="ml-4 text-slate-500">
│
</div>

<div className="flex items-center gap-4">
<span className="text-2xl">📅</span>
<p>Sprint 18 Report</p>
</div>

<div className="ml-4 text-slate-500">
│
</div>

<div className="flex items-center gap-4">
<span className="text-2xl">🚨</span>
<p>Incident #245</p>
</div>

<div className="ml-4 text-slate-500">
│
</div>

<div className="flex items-center gap-4">
<span className="text-2xl">📜</span>
<p>Deployment Logs</p>
</div>

<div className="ml-4 text-slate-500">
│
</div>

<div className="flex items-center gap-4">
<span className="text-2xl">✅</span>
<p>Generated Engineering Answer</p>
</div>

</div>

</div>

)}

            <ul className="space-y-3">
              <li>✅ Sprint 18 Report</li>
              <li>✅ Architecture Meeting Notes</li>
              <li>✅ Incident #245</li>
              <li>✅ Deployment Log</li>
            </ul>

          </div>

          {decision && (
            <div className="bg-slate-900 rounded-xl border border-blue-600 p-6">

              <h3 className="text-2xl font-bold text-blue-400 mb-6">
                🧠 Decision Intelligence
              </h3>

              <div className="grid md:grid-cols-2 gap-6">

                <div>
                  <p className="text-gray-400 text-sm">Decision</p>
                  <h4 className="text-lg font-semibold">{decision.title}</h4>
                </div>

                <div>
                  <p className="text-gray-400 text-sm">Approved By</p>
                  <h4 className="text-lg font-semibold">{decision.approved}</h4>
                </div>

                <div>
                  <p className="text-gray-400 text-sm">Reason</p>
                  <h4 className="text-lg font-semibold">{decision.reason}</h4>
                </div>

                <div>
                  <p className="text-gray-400 text-sm">Alternatives</p>
                  <h4 className="text-lg font-semibold">{decision.alternatives}</h4>
                </div>

              </div>

              <div className="mt-6 p-4 bg-slate-800 rounded-lg">

                <p className="text-gray-400 text-sm mb-2">
                  Business Impact
                </p>

                <ul className="space-y-2">
                  {decision.impact.map((item, index) => (
                    <li key={index}>✅ {item}</li>
                  ))}
                </ul>

              </div>

            </div>
          )}

        </div>
      )}
    </div>
  );
}