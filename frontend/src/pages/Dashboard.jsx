import DashboardCards from "../components/DashboardCards";
import Panels from "../components/Panels";

export default function Dashboard() {
  return (
    <>
      <h2 className="text-4xl font-bold">
        Welcome Back 👋
      </h2>

      <p className="text-slate-400 mt-2">
        RecallAI preserves your organization's engineering knowledge.
      </p>

      <DashboardCards />

      <Panels />
    </>
  );
}