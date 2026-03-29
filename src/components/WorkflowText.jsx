import { useState } from "react";
import { Sparkles, Wand2 } from "lucide-react";
import { getEnhancedPrompt, generateImage } from "../utils/apiHelpers";

function WorkflowText() {
  const [userPrompt, setUserPrompt] = useState("");
  const [enhancedPrompt, setEnhancedPrompt] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleEnhance = async () => {
    setLoading(true);
    const result = await getEnhancedPrompt(userPrompt);
    setEnhancedPrompt(result);
    setLoading(false);
  };

  const handleGenerate = async () => {
    setLoading(true);
    const img = await generateImage(enhancedPrompt);
    setImage(img);
    setLoading(false);
  };

  return (
    <div className="flex flex-col gap-5">

      <div className="flex items-center gap-2 text-lg font-semibold">
        <Sparkles size={20} /> Create Stunning AI Images
      </div>

      <textarea
        className="p-4 rounded-xl bg-white/90 text-black outline-none focus:ring-2 focus:ring-indigo-500"
        placeholder="Describe your idea... (e.g. futuristic city at sunset)"
        onChange={(e) => setUserPrompt(e.target.value)}
      />

      <button
        onClick={handleEnhance}
        className="flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 py-3 rounded-xl font-semibold hover:scale-105 transition"
      >
        <Wand2 size={18} /> Enhance Prompt
      </button>

      {enhancedPrompt && (
        <>
          <textarea
            className="p-4 rounded-xl bg-white/90 text-black outline-none"
            value={enhancedPrompt}
            onChange={(e) => setEnhancedPrompt(e.target.value)}
          />

          <button
            onClick={handleGenerate}
            className="bg-gradient-to-r from-pink-500 to-orange-500 py-3 rounded-xl font-semibold hover:scale-105 transition"
          >
            Generate Image 🎨
          </button>
        </>
      )}

      {loading && (
        <div className="flex justify-center">
          <div className="w-10 h-10 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

      {image && (
        <div className="mt-4 rounded-2xl overflow-hidden shadow-2xl border border-white/20">
          <img src={image} alt="AI Result" className="w-full" />
        </div>
      )}
    </div>
  );
}

export default WorkflowText;