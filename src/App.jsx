import { useState } from "react";
import WorkflowText from "./components/WorkflowText";
import WorkflowImage from "./components/WorkflowImage";

function App() {
  const [activeTab, setActiveTab] = useState("text");

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-indigo-900 to-purple-900 text-white">
      <div className="text-center py-6 text-4xl font-extrabold tracking-wide">
        Pear Media AI 🚀
      </div>

      <div className="flex justify-center gap-4 mb-8">
        <button
          onClick={() => setActiveTab("text")}
          className={`px-6 py-2 rounded-full transition ${
            activeTab === "text"
              ? "bg-white text-black shadow-lg"
              : "bg-white/10 hover:bg-white/20"
          }`}
        >
          Creative Studio
        </button>

        <button
          onClick={() => setActiveTab("image")}
          className={`px-6 py-2 rounded-full transition ${
            activeTab === "image"
              ? "bg-white text-black shadow-lg"
              : "bg-white/10 hover:bg-white/20"
          }`}
        >
          Style Lab
        </button>
      </div>

      <div className="flex justify-center px-4">
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 w-full max-w-4xl shadow-2xl">
          {activeTab === "text" ? <WorkflowText /> : <WorkflowImage />}
        </div>
      </div>
    </div>
  );
}

export default App;