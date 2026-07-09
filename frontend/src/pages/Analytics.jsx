import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
const lineData = [
  { day: "Mon", queries: 120 },
  { day: "Tue", queries: 180 },
  { day: "Wed", queries: 240 },
  { day: "Thu", queries: 210 },
  { day: "Fri", queries: 170 },
  { day: "Sat", queries: 200 },
  { day: "Sun", queries: 150 },
];

const pieData = [
  { name: "Architecture Docs", value: 40 },
  { name: "Incident Reports", value: 25 },
  { name: "Meeting Notes", value: 20 },
  { name: "Deployment Logs", value: 15 },
];

const COLORS = [
  "#3B82F6",
  "#10B981",
  "#F59E0B",
  "#EF4444",
];
export default function Analytics() {
  return (
    <div>

      <h1 className="text-4xl font-bold mb-8">
        📊 Analytics Dashboard
      </h1>

      <div className="grid md:grid-cols-4 gap-6">

        <div className="bg-slate-900 p-6 rounded-xl border border-slate-700">
          <h3 className="text-slate-400">AI Queries</h3>
          <p className="text-4xl font-bold mt-4 text-blue-400">
            1,248
          </p>
        </div>

        <div className="bg-slate-900 p-6 rounded-xl border border-slate-700">
          <h3 className="text-slate-400">Memory Accuracy</h3>
          <p className="text-4xl font-bold mt-4 text-green-400">
            96%
          </p>
        </div>

        <div className="bg-slate-900 p-6 rounded-xl border border-slate-700">
          <h3 className="text-slate-400">Cost Saved</h3>
          <p className="text-4xl font-bold mt-4 text-yellow-400">
            ₹48K
          </p>
        </div>

        <div className="bg-slate-900 p-6 rounded-xl border border-slate-700">
          <h3 className="text-slate-400">Avg Response</h3>
          <p className="text-4xl font-bold mt-4 text-pink-400">
            0.7s
          </p>
        </div>

      </div>

      <div className="grid md:grid-cols-2 gap-6 mt-10">

        <div className="bg-slate-900 p-6 rounded-xl border border-slate-700">

          <h2 className="text-2xl font-bold mb-6">
            📈 Weekly AI Queries
          </h2>
          

          <div className="space-y-4">

            <div>
              <p>Monday</p>
              <div className="w-full bg-slate-700 h-3 rounded-full">
                <div className="bg-blue-500 h-3 rounded-full w-2/3"></div>
              </div>
            </div>

            <div>
              <p>Tuesday</p>
              <div className="w-full bg-slate-700 h-3 rounded-full">
                <div className="bg-blue-500 h-3 rounded-full w-3/4"></div>
              </div>
            </div>

            <div>
              <p>Wednesday</p>
              <div className="w-full bg-slate-700 h-3 rounded-full">
                <div className="bg-blue-500 h-3 rounded-full w-full"></div>
              </div>
            </div>

            <div>
              <p>Thursday</p>
              <div className="w-full bg-slate-700 h-3 rounded-full">
                <div className="bg-blue-500 h-3 rounded-full w-4/5"></div>
              </div>
            </div>

            <div>
              <p>Friday</p>
              <div className="w-full bg-slate-700 h-3 rounded-full">
                <div className="bg-blue-500 h-3 rounded-full w-3/5"></div>
              </div>
            </div>

          </div>

          <div>
<div>
  <p>Saturday</p>
  <div className="w-full bg-slate-700 h-3 rounded-full">
    <div className="bg-blue-500 h-3 rounded-full w-5/6"></div>
  </div>
</div>

<div>
  <p>Sunday</p>
  <div className="w-full bg-slate-700 h-3 rounded-full">
    <div className="bg-blue-500 h-3 rounded-full w-1/2"></div>
  </div>
</div>
</div>

        </div>

        <div className="bg-slate-900 p-6 rounded-xl border border-slate-700">

          <h2 className="text-2xl font-bold mb-6">
            🧠 Top Knowledge Sources
          </h2>

          <div className="space-y-5">

            <div>
              <div className="flex justify-between">
                <span>Architecture Docs</span>
                <span>92%</span>
              </div>

              <div className="w-full bg-slate-700 h-3 rounded-full mt-2">
                <div className="bg-green-500 h-3 rounded-full w-11/12"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between">
                <span>Incident Reports</span>
                <span>87%</span>
              </div>

              <div className="w-full bg-slate-700 h-3 rounded-full mt-2">
                <div className="bg-yellow-500 h-3 rounded-full w-4/5"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between">
                <span>Meeting Notes</span>
                <span>81%</span>
              </div>

              <div className="w-full bg-slate-700 h-3 rounded-full mt-2">
                <div className="bg-pink-500 h-3 rounded-full w-3/4"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between">
                <span>Deployment Logs</span>
                <span>76%</span>
              </div>

              <div className="w-full bg-slate-700 h-3 rounded-full mt-2">
                <div className="bg-cyan-500 h-3 rounded-full w-2/3"></div>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}