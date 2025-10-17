# Grammar Correction App - Simple Workflow

## 📋 Summary

You have **2 simple options** to deploy your Kaggle-trained model:

---

## ✅ OPTION 1: Hugging Face Hub (RECOMMENDED - Easiest)

### In Kaggle:
```
1. Run cell 21 → Saves model to ./model
2. Run cell 25 → Uploads to Hugging Face Hub
3. Copy your model URL (e.g., username/grammar-correction-t5-temp)
```

### On Your Computer:
```
1. Edit python-api/api.py line 26 with your model URL
2. Run: npm run dev:full
3. Done! API downloads model automatically
```

**Pros:**
- ✅ No manual downloads
- ✅ Works anywhere
- ✅ Automatic caching
- ✅ Easy updates

---

## 🔄 OPTION 2: Local Model (If HF doesn't work)

### In Kaggle:
```
1. Run cell 21 → Saves model
2. Run cell 22 → Creates zip file
3. Download from Output tab
```

### On Your Computer:
```
1. Extract zip to: python-api/model/
2. Run: npm run dev:full
3. Done!
```

**Cons:**
- ❌ Large download (850MB)
- ❌ Manual file management
- ❌ Download issues with Kaggle

---

## 🎯 Architecture

```
┌─────────────┐
│   Kaggle    │
│  Notebook   │ (Train T5 Model)
└──────┬──────┘
       │
       ↓ Upload
┌──────────────┐
│ Hugging Face │ (Model Storage)
│     Hub      │
└──────┬───────┘
       │
       ↓ Auto-download
┌──────────────┐
│  Python API  │ (FastAPI on port 5000)
│   (T5 Model) │
└──────┬───────┘
       │
       ↓ HTTP /predict
┌──────────────┐
│  Node Server │ (Express on port 8787)
└──────┬───────┘
       │
       ↓ Proxy
┌──────────────┐
│   React UI   │ (Vite on port 8080)
│  (shadcn-ui) │
└──────────────┘
```

---

## 📁 Project Structure

```
correct-charm/
├── python-api/
│   ├── api.py              # FastAPI server (loads model)
│   ├── requirements.txt    # Python dependencies
│   ├── run-api.ps1        # Startup script
│   └── model/             # (Optional) Local model folder
│
├── server/
│   └── index.js           # Node Express proxy
│
├── src/
│   └── pages/
│       └── Index.tsx      # React UI
│
├── package.json           # Node dependencies & scripts
├── README.md             # Full documentation
└── SETUP_INSTRUCTIONS.md # Quick setup guide
```

---

## 🚀 Commands

```powershell
# Install dependencies
npm install

# Run everything (Python API + Node + React)
npm run dev:full

# Run individually
npm run server      # Node server only
npm run dev         # React UI only
cd python-api && .\run-api.ps1  # Python API only
```

---

## 🎉 Result

Visit **http://localhost:8080** to use your grammar correction app!

Type any ungrammatical sentence and get instant corrections powered by your custom-trained T5 model from Kaggle.
