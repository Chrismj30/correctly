// Simple Express server to bridge the UI with your model endpoint
// Usage:
//  - DEV: npm run server (starts on PORT 8787)
//  - Configure one of the following to route requests:
//      HUGGINGFACE_API_URL     e.g., https://api-inference.huggingface.co/models/<org>/<model>
//      HUGGINGFACE_API_TOKEN   your HF token
//      PYTHON_SERVICE_URL      e.g., http://127.0.0.1:5000/predict (if you run a local Python Flask/FastAPI)

import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 8787;

app.use(cors());
app.use(express.json({ limit: "1mb" }));

// Health check
app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

// Main predict endpoint
app.post("/predict", async (req, res) => {
  try {
    const { text } = req.body || {};
    if (typeof text !== "string" || !text.trim()) {
      return res.status(400).json({ error: "Missing 'text' in request body" });
    }

    // Prefer a Python service if provided
    const PY_SERVICE = process.env.PYTHON_SERVICE_URL;
    if (PY_SERVICE) {
      const r = await fetch(PY_SERVICE, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      if (!r.ok) {
        const body = await r.text();
        return res.status(502).json({ error: "Python service error", details: body });
      }
      const data = await r.json();
      // Expect { corrected_text: string }
      return res.json({ corrected_text: data.corrected_text ?? data.text ?? text });
    }

    // Hugging Face Inference API fallback
    const HF_URL = process.env.HUGGINGFACE_API_URL; // full URL to your deployed model
    const HF_TOKEN = process.env.HUGGINGFACE_API_TOKEN; // token with access to the model
    if (HF_URL && HF_TOKEN) {
      // T5 grammar correction expects the prefix "grammar: "
      const input = text.startsWith("grammar:") ? text : `grammar: ${text}`;
      const r = await fetch(HF_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${HF_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ inputs: input, options: { wait_for_model: true } }),
      });
      if (!r.ok) {
        const body = await r.text();
        return res.status(502).json({ error: "Hugging Face API error", details: body });
      }
      const data = await r.json();
      // Data format can vary; common shapes shown below
      let corrected = text;
      if (Array.isArray(data) && data.length > 0) {
        // e.g., [{generated_text: "..."}]
        corrected = data[0]?.generated_text ?? corrected;
      } else if (typeof data === "object" && data !== null) {
        // e.g., { generated_text: "..." }
        corrected = data.generated_text ?? corrected;
      }
      return res.json({ corrected_text: corrected });
    }

    // Demo fallback: echo input (so UI still works without a backend)
    return res.json({ corrected_text: text });
  } catch (err) {
    console.error("/predict error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
