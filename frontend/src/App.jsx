import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";

import Dashboard from "./pages/Dashboard";
import Chat from "./pages/Chat";
import MemoryTimeline from "./pages/MemoryTimeline";
import KnowledgeBase from "./pages/KnowledgeBase";
import Analytics from "./pages/Analytics";
import MemoryGraph from "./pages/MemoryGraph";
import CommandPalette from "./components/CommandPalette";
function App() {
  return (
    
    <BrowserRouter>
    <CommandPalette />
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/timeline" element={<MemoryTimeline />} />
          <Route path="/knowledge" element={<KnowledgeBase />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/graph" element={<MemoryGraph />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;