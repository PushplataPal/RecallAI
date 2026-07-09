import DashboardCards from "../components/DashboardCards";
import Panels from "../components/Panels";
import TopBar from "../components/TopBar";

export default function Dashboard() {
  return (
    <>
    <TopBar />

      <h2 className="text-4xl font-bold">
        Welcome Back 👋
      </h2>

      <p className="text-slate-400 mt-2">
        RecallAI preserves your organization's engineering knowledge.
      </p>

      <DashboardCards />

      <Panels />

      {/* New Section */}

      <div className="grid lg:grid-cols-2 gap-8 mt-10">

        {/* Live Activity */}

        <div className="bg-slate-900 border border-slate-700 rounded-xl p-6">

          <h2 className="text-2xl font-bold text-blue-400 mb-6">
            🔔 Live Activity
          </h2>

          <div className="space-y-5">

            <div className="flex justify-between border-b border-slate-700 pb-3">
              <div>
                <p className="font-semibold">
                  Sprint 19 Report Indexed
                </p>
                <p className="text-sm text-slate-400">
                  Backend Team
                </p>
              </div>

              <span className="text-green-400">
                Just now
              </span>
            </div>

            <div className="flex justify-between border-b border-slate-700 pb-3">
              <div>
                <p className="font-semibold">
                  Incident #351 Resolved
                </p>
                <p className="text-sm text-slate-400">
                  SRE Team
                </p>
              </div>

              <span className="text-yellow-400">
                5 min ago
              </span>
            </div>

            <div className="flex justify-between border-b border-slate-700 pb-3">
              <div>
                <p className="font-semibold">
                  Architecture Decision Updated
                </p>
                <p className="text-sm text-slate-400">
                  Cloud Team
                </p>
              </div>

              <span className="text-blue-400">
                12 min ago
              </span>
            </div>

            <div className="flex justify-between">
              <div>
                <p className="font-semibold">
                  AI Memory Synced
                </p>
                <p className="text-sm text-slate-400">
                  Knowledge Base
                </p>
              </div>

              <span className="text-purple-400">
                20 min ago
              </span>
            </div>

          </div>

        </div>

        {/* AI Insights */}

        <div className="bg-slate-900 border border-slate-700 rounded-xl p-6">

          <h2 className="text-2xl font-bold text-green-400 mb-6">
            📈 AI Insights
          </h2>

          <div className="space-y-5">

            <div className="flex justify-between">
              <span>📄 Documents Indexed</span>
              <span className="font-bold">1248</span>
            </div>

            <div className="flex justify-between">
              <span>🧠 Memory Accuracy</span>
              <span className="font-bold text-green-400">
                96%
              </span>
            </div>

            <div className="flex justify-between">
              <span>⚡ Avg Response</span>
              <span className="font-bold">
                0.7 sec
              </span>
            </div>

            <div className="flex justify-between">
              <span>💰 Estimated Cost Saved</span>
              <span className="font-bold text-yellow-400">
                ₹48K
              </span>
            </div>

            <div className="flex justify-between">
              <span>👥 Queries Today</span>
              <span className="font-bold text-blue-400">
                214
              </span>
            </div>

          </div>

        </div>

      </div>

    </>
  );
}