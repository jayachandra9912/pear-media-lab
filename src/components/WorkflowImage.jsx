import { useState } from "react";
import { Upload, Sparkles } from "lucide-react";
import { analyzeImage, generateImage } from "../utils/apiHelpers";

function WorkflowImage() {
  const [preview, setPreview] = useState(null);
  const [base64, setBase64] = useState("");
  const [analysis, setAnalysis] = useState("");
  const [generated, setGenerated] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpload = (e) => {
    const file = e.target.files[0];

    const reader = new FileReader();
    reader.onloadend = () => {
      setBase64(reader.result);
      setPreview(reader.result);
    };

    if (file) reader.readAsDataURL(file);
  };

  const handleAnalyze = async () => {
    setLoading(true);
    const result = await analyzeImage(base64);
    setAnalysis(result);
    setLoading(false);
  };

  const handleGenerate = async () => {
    setLoading(true);
    const prompt = `Create a variation of an image with this description: ${analysis}`;
    const img = await generateImage(prompt);
    setGenerated(img);
    setLoading(false);
  };

  return (
    <div className="flex flex-col gap-5 items-center">

      <div className="text-lg font-semibold flex items-center gap-2">
        <Upload size={20} /> Style Lab (AI Vision)
      </div>

      <label className="cursor-pointer bg-white/10 border border-white/20 p-6 rounded-xl hover:bg-white/20">
        Upload Image
        <input type="file" hidden onChange={handleUpload} />
      </label>

      {preview && (
        <img src={preview} className="rounded-xl max-w-md shadow-lg" />
      )}

      {preview && (
        <button
          onClick={handleAnalyze}
          className="bg-indigo-600 px-6 py-2 rounded-xl"
        >
          Analyze Image 🔍
        </button>
      )}

      {analysis && (
        <div className="bg-white/10 p-4 rounded-xl text-sm">
          {analysis}
        </div>
      )}

      {analysis && (
        <button
          onClick={handleGenerate}
          className="bg-pink-600 px-6 py-2 rounded-xl flex items-center gap-2"
        >
          <Sparkles size={16} /> Generate Variation
        </button>
      )}

      {loading && (
        <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
      )}

      {generated && (
        <img src={generated} className="rounded-xl shadow-lg mt-4" />
      )}
    </div>
  );
}

export default WorkflowImage;