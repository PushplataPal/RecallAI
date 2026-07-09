export default function MemoryGraph() {
  return (
    <div>

      <h1 className="text-4xl font-bold mb-10">
        🕸️ AI Memory Graph
      </h1>

      <div className="bg-slate-900 rounded-xl border border-slate-700 p-10">

        <div className="flex flex-col items-center space-y-6">

          <div className="bg-blue-600 px-6 py-3 rounded-xl font-bold">
            RabbitMQ Migration
          </div>

          <div className="h-10 w-1 bg-blue-500"></div>

          <div className="grid md:grid-cols-2 gap-10">

            <div className="bg-slate-800 px-5 py-4 rounded-xl">
              📄 Sprint 18 Report
            </div>

            <div className="bg-slate-800 px-5 py-4 rounded-xl">
              🏗️ Architecture Decision
            </div>

          </div>

          <div className="h-10 w-1 bg-blue-500"></div>

          <div className="grid md:grid-cols-2 gap-10">

            <div className="bg-slate-800 px-5 py-4 rounded-xl">
              🚨 Incident #245
            </div>

            <div className="bg-slate-800 px-5 py-4 rounded-xl">
              🚀 Deployment Logs
            </div>

          </div>

          <div className="h-10 w-1 bg-blue-500"></div>

          <div className="bg-green-600 px-6 py-3 rounded-xl font-bold">
            ✅ Final Engineering Answer
          </div>

        </div>

      </div>

    </div>
  );
}