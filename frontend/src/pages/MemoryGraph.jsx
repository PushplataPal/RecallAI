import { useState } from "react";

export default function MemoryGraph() {
  const [selectedNode, setSelectedNode] = useState("rabbitmq");

  return (
    <div>

      <h1 className="text-4xl font-bold mb-10">
        🕸️ AI Memory Graph
      </h1>

      <div className="bg-slate-900 rounded-xl border border-slate-700 p-10">

        <div className="flex flex-col items-center space-y-6">

          {/* Root Node */}

          <div
            onClick={() => setSelectedNode("rabbitmq")}
            className={`px-8 py-4 rounded-xl font-bold cursor-pointer transition ${
              selectedNode === "rabbitmq"
                ? "bg-blue-600"
                : "bg-slate-700 hover:bg-blue-700"
            }`}
          >
            RabbitMQ Migration
          </div>

          <div className="h-10 w-1 bg-blue-500"></div>

          {/* Level 2 */}

          <div className="grid md:grid-cols-2 gap-10">

            <div
              onClick={() => setSelectedNode("sprint")}
              className={`px-6 py-4 rounded-xl cursor-pointer transition ${
                selectedNode === "sprint"
                  ? "bg-blue-600"
                  : "bg-slate-700 hover:bg-blue-700"
              }`}
            >
              📄 Sprint 18 Report
            </div>

            <div
              onClick={() => setSelectedNode("architecture")}
              className={`px-6 py-4 rounded-xl cursor-pointer transition ${
                selectedNode === "architecture"
                  ? "bg-blue-600"
                  : "bg-slate-700 hover:bg-blue-700"
              }`}
            >
              🏗️ Architecture Decision
            </div>

          </div>

          <div className="h-10 w-1 bg-blue-500"></div>

          {/* Level 3 */}

          <div className="grid md:grid-cols-2 gap-10">

            <div
              onClick={() => setSelectedNode("incident")}
              className={`px-6 py-4 rounded-xl cursor-pointer transition ${
                selectedNode === "incident"
                  ? "bg-blue-600"
                  : "bg-slate-700 hover:bg-blue-700"
              }`}
            >
              🚨 Incident #245
            </div>

            <div
              onClick={() => setSelectedNode("deployment")}
              className={`px-6 py-4 rounded-xl cursor-pointer transition ${
                selectedNode === "deployment"
                  ? "bg-blue-600"
                  : "bg-slate-700 hover:bg-blue-700"
              }`}
            >
              🚀 Deployment Logs
            </div>

          </div>

          <div className="h-10 w-1 bg-blue-500"></div>

          {/* Final Node */}

          <div
            onClick={() => setSelectedNode("answer")}
            className={`px-8 py-4 rounded-xl font-bold cursor-pointer transition text-white text-lg ${
              selectedNode === "answer"
                ? "bg-green-600"
                : "bg-slate-700 hover:bg-green-700"
            }`}
          >
            ✅ Final Engineering Answer
          </div>

        </div>

      </div>

      {selectedNode && (

        <div className="mt-10 bg-slate-900 border border-blue-600 rounded-xl p-8">

          <h2 className="text-3xl font-bold text-blue-400 mb-6">
            📖 Knowledge Details
          </h2>
                    {selectedNode === "rabbitmq" && (
            <>
              <h3 className="text-2xl font-bold text-white">
                RabbitMQ Migration
              </h3>

              <p className="mt-4">
                <strong>Approved By:</strong> Backend Architecture Team
              </p>

              <p className="mt-3">
                <strong>Reason:</strong> Reduced latency by 60% and improved
                scalability by introducing asynchronous messaging.
              </p>

              <h4 className="mt-6 font-semibold text-blue-400">
                Business Impact
              </h4>

              <ul className="mt-3 space-y-2">
                <li>✅ 60% lower latency</li>
                <li>✅ Better scalability</li>
                <li>✅ Reliable async communication</li>
                <li>✅ Lower infrastructure cost</li>
              </ul>
            </>
          )}

          {selectedNode === "sprint" && (
            <>
              <h3 className="text-2xl font-bold">
                Sprint 18 Report
              </h3>

              <p className="mt-4">
                Sprint 18 focused on migrating synchronous API communication
                to RabbitMQ queues to improve response time during peak load.
              </p>

              <ul className="mt-5 space-y-2">
                <li>📌 Queue Integration Completed</li>
                <li>📌 API Response Improved</li>
                <li>📌 Load Testing Successful</li>
              </ul>
            </>
          )}

          {selectedNode === "architecture" && (
            <>
              <h3 className="text-2xl font-bold">
                Architecture Decision
              </h3>

              <p className="mt-4">
                Engineering team compared Kafka, Redis Streams and RabbitMQ
                before selecting RabbitMQ because of lower operational
                complexity and faster implementation.
              </p>

              <ul className="mt-5 space-y-2">
                <li>⚖ Compared 3 messaging systems</li>
                <li>🏆 RabbitMQ Selected</li>
                <li>📈 Improved Scalability</li>
              </ul>
            </>
          )}

          {selectedNode === "incident" && (
            <>
              <h3 className="text-2xl font-bold">
                Incident #245
              </h3>

              <p className="mt-4">
                Production database timeout occurred because traffic exceeded
                normal limits. Queue-based processing reduced database load.
              </p>

              <ul className="mt-5 space-y-2">
                <li>🚨 Root Cause Identified</li>
                <li>🛠 Monitoring Added</li>
                <li>✅ Issue Resolved</li>
              </ul>
            </>
          )}

          {selectedNode === "deployment" && (
            <>
              <h3 className="text-2xl font-bold">
                Deployment Logs
              </h3>

              <p className="mt-4">
                Deployment completed successfully using Kubernetes Rolling
                Update strategy with zero downtime.
              </p>

              <ul className="mt-5 space-y-2">
                <li>🚀 Zero Downtime</li>
                <li>☸ Kubernetes Rolling Update</li>
                <li>✅ Health Checks Passed</li>
              </ul>
            </>
          )}

          {selectedNode === "answer" && (
            <>
              <h3 className="text-2xl font-bold text-green-400">
                Final Engineering Answer
              </h3>

              <p className="mt-4">
                RecallAI analyzed Sprint Reports, Architecture Decisions,
                Incident Logs and Deployment History before generating the
                engineering answer.
              </p>

              <div className="mt-6 bg-slate-800 rounded-xl p-5">
                <h4 className="font-semibold text-blue-400 mb-3">
                  AI Reasoning Flow
                </h4>

                <ol className="list-decimal list-inside space-y-2">
                  <li>Retrieved related documents</li>
                  <li>Matched historical decisions</li>
                  <li>Compared engineering patterns</li>
                  <li>Generated final engineering recommendation</li>
                </ol>
              </div>
            </>
          )}

        </div>
      )}

    </div>
  );
}