# Setup Instructions - Grammar Correction App

## 🎯 Quick Setup (3 Steps)

### Step 1: Upload Model to Hugging Face (In Kaggle)

1. **Run cell 21** (Save model cell) in your Kaggle notebook
2. **Run cell 25** (Hugging Face upload cell):
   - Add your HF token to Kaggle secrets: Add-ons → Secrets → Add `HF_TOKEN`
   - Or uncomment and paste token in cell 26
3. **Copy your model URL** from the output (e.g., `your-username/grammar-correction-t5-temp`)

### Step 2: Update API Configuration (Locally)

Edit `python-api/api.py` line 26:

```python
HF_MODEL_ID = "your-username/grammar-correction-t5-temp"  # Replace with your actual HF model ID
```

### Step 3: Run the Application

```powershell
# Install dependencies (first time only)
npm install

# Start everything
npm run dev:full
```

The app will:
- ✅ Download your model from Hugging Face automatically
- ✅ Start Python API on http://localhost:5000
- ✅ Start React UI on http://localhost:8080
- ✅ Open your browser

## 🧪 Test the App

1. Open http://localhost:8080
2. Type a sentence with grammar errors: "I has a apple"
3. Click "Correct Grammar"
4. See the corrected output!

## 📝 Notes

- **First run**: Model download takes 2-5 minutes (850MB file)
- **Subsequent runs**: Model is cached locally, starts instantly
- **No manual downloads needed**: API handles everything automatically

## 🔧 Troubleshooting

### "Model not found" error
- Check `HF_MODEL_ID` in `api.py` matches your Hugging Face repo
- Make sure your Hugging Face repo is public or you're logged in

### Python API won't start
- Make sure Python 3.9+ is installed
- Run manually: `cd python-api && .\run-api.ps1`

### React UI won't start
- Make sure Node.js is installed
- Run: `npm install` then `npm run dev`

## 🎉 Done!

Your grammar correction app is now running with your custom-trained T5 model from Kaggle!
