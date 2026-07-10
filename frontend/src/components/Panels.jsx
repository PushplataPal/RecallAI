export default function Panels() {
  return (
    <div className="grid lg:grid-cols-2 gap-6 mt-8">

      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">

        <h2 className="text-xl font-bold mb-5">
          Recent Engineering Decisions
        </h2>

        <div className="space-y-4">

          <div className="bg-slate-800 p-4 rounded-xl">
            <h3 className="font-semibold">
              RabbitMQ Migration
            </h3>

            <p className="text-slate-400 text-sm mt-2">
              Reduced latency by 60%
            </p>
          </div>

          <div className="bg-slate-800 p-4 rounded-xl">
            <h3 className="font-semibold">
              Payment API Refactor
            </h3>

            <p className="text-slate-400 text-sm mt-2">
              Improved scalability
            </p>
          </div>

          <div className="bg-slate-800 p-4 rounded-xl">
            <h3 className="font-semibold">
              Incident #245
            </h3>

            <p className="text-slate-400 text-sm mt-2">
              Database timeout resolved
            </p>
          </div>

        </div>

      </div>

      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">

        <h2 className="text-xl font-bold">
          AI Status
        </h2>

        <div className="mt-6 space-y-4">

          <div className="flex justify-between">
            <span>Memory Engine</span>
            <span className="text-green-400">Online</span>
          </div>

          <div className="flex justify-between">
            <span>Hindsight</span>
            <span className="text-green-400">Connected</span>
          </div>

          <div className="flex justify-between">
            <span>cascadeflow</span>
            <span className="text-green-400">Active</span>
          </div>

          <div className="flex justify-between">
            <span>LLM</span>
            <span className="text-blue-400">
              Groq
            </span>
            
          </div>

        </div>

      </div>

    </div>
  );
}