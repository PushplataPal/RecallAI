import React from "react";
import { Link, NavLink } from "react-router-dom";


const Layout = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-slate-950 text-white">

      <aside className="w-64 bg-slate-900 border-r border-slate-800 p-6">

        <h1 className="text-3xl font-bold text-blue-400">
          RecallAI
        </h1>

        <p className="text-sm text-slate-400 mt-2">
          Your company never forgets.
        </p>

      <nav className="mt-10 space-y-3">

  <NavLink
    to="/"
    end
    className={({ isActive }) =>
      `block px-4 py-3 rounded-lg transition ${
        isActive
          ? "bg-blue-600 text-white"
          : "hover:bg-slate-800 text-slate-300"
      }`
    }
    
  >
    🏠 Dashboard
  </NavLink>

  <NavLink
    to="/chat"
    className={({ isActive }) =>
      `block px-4 py-3 rounded-lg transition ${
        isActive
          ? "bg-blue-600 text-white"
          : "hover:bg-slate-800 text-slate-300"
      }`
    }
  >
    💬 AI Chat
  </NavLink>

  <NavLink
    to="/timeline"
    className={({ isActive }) =>
      `block px-4 py-3 rounded-lg transition ${
        isActive
          ? "bg-blue-600 text-white"
          : "hover:bg-slate-800 text-slate-300"
      }`
    }
  >
    🧠 Memory Timeline
  </NavLink>

  <NavLink
    to="/knowledge"
    className={({ isActive }) =>
      `block px-4 py-3 rounded-lg transition ${
        isActive
          ? "bg-blue-600 text-white"
          : "hover:bg-slate-800 text-slate-300"
      }`
    }
  >
    📚 Knowledge Base
  </NavLink>

  <NavLink
    to="/analytics"
    className={({ isActive }) =>
      `block px-4 py-3 rounded-lg transition ${
        isActive
          ? "bg-blue-600 text-white"
          : "hover:bg-slate-800 text-slate-300"
      }`
    }
  >
    📊 Analytics
  </NavLink>
 <NavLink
  to="/graph"
  className={({ isActive }) =>
    `block px-4 py-3 rounded-lg transition ${
      isActive
        ? "bg-blue-600 text-white"
        : "hover:bg-slate-800 text-slate-300"
    }`
  }
>
  🕸️ AI Memory Graph
</NavLink>

</nav>

<div className="mt-10 bg-slate-800 border border-slate-700 rounded-xl p-4">

  <h3 className="text-blue-400 font-bold mb-4">
    🤖 AI Status
  </h3>

  <div className="space-y-3 text-sm">

    <div className="flex justify-between">
      <span>AI Engine</span>
      <span className="text-green-400">● Online</span>
    </div>

    <div className="flex justify-between">
      <span>Memory</span>
      <span className="text-green-400">Synced</span>
    </div>

    <div className="flex justify-between">
      <span>LLM</span>
      <span className="text-green-400">Groq</span>
    </div>

    <div className="flex justify-between">
      <span>Documents</span>
      <span className="text-blue-400">1,248</span>
    </div>

  </div>

</div>
<div className="mt-4">

  <div className="text-xs text-slate-400 mb-2">
    Memory Usage
  </div>

  <div className="w-full h-2 bg-slate-700 rounded-full">

    <div
      className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
      style={{ width: "82%" }}
    ></div>

  </div>

  <p className="text-xs text-slate-400 mt-2">
    82% Knowledge Indexed
  </p>
  

</div>
      </aside>

      <main className="flex-1 p-10">
        {children}
      </main>

    </div>
  );
};

export default Layout;