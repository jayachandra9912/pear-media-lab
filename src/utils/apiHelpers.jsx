export const getEnhancedPrompt = async (input) => {
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${import.meta.env.VITE_GEMINI_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `Transform this into a cinematic 50-word image prompt with lighting, camera angle, and artistic style:\n${input}`,
                },
              ],
            },
          ],
        }),
      }
    );

    const data = await response.json();
    console.log("Gemini response:", data);

    return data?.candidates?.[0]?.content?.parts?.[0]?.text || input;
  } catch (error) {
    console.log("Gemini Error:", error);
    return input;
  }
};


export const generateImage = async (prompt) => {
  try {
    const response = await fetch("http://localhost:5000/generate-image", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt }),
    });

    const blob = await response.blob();
    return URL.createObjectURL(blob);
  } catch (error) {
    console.log("Image Error:", error);
  }
};

export const analyzeImage = async (base64Image) => {
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${import.meta.env.VITE_GEMINI_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: "Analyze this image and return: main subject, color palette, artistic style.",
                },
                {
                  inline_data: {
                    mime_type: "image/png",
                    data: base64Image.split(",")[1],
                  },
                },
              ],
            },
          ],
        }),
      }
    );

    const data = await response.json();
    console.log("Analysis:", data);

    return data?.candidates?.[0]?.content?.parts?.[0]?.text;
  } catch (error) {
    console.log("Analyze Error:", error);
  }
};