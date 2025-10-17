# Grammar Correction App with Gemini AI

Full-stack grammar correction application powered by Google Gemini API.

## Project info

**URL**: https://lovable.dev/projects/376ab958-a006-4d2a-81ab-9ec257eb345b

## ⚡ Super Simple Setup (1 Step!)

```powershell
npm run dev:full
```

**Done!** Open http://localhost:8080 🎉

### What Happens:
- ✅ Python API starts with Gemini AI integration
- ✅ Node server starts and proxies requests
- ✅ React UI opens in your browser
- ✅ Ready to correct grammar instantly!

---

## 🎯 Features

- 🤖 **Powered by Google Gemini Pro** - Advanced AI grammar correction
- ⚡ **Instant corrections** - No model downloads needed
- 🎨 **Beautiful UI** - Built with React and shadcn-ui
- 🔄 **Real-time** - Fast API responses

---

## 🏗️ Architecture

```
React UI (Port 8080)
    ↓
Node Express (Port 8787)
    ↓
Python FastAPI (Port 5000)
    ↓
Google Gemini API
```

---

## 📚 Documentation

- **[GEMINI_SETUP.md](./GEMINI_SETUP.md)** - Complete setup guide
- **[QUICK_REFERENCE.md](./QUICK_REFERENCE.md)** - API reference & commands
- **[WORKFLOW.md](./WORKFLOW.md)** - Architecture details

---

## 🛠️ Development

```powershell
# Install dependencies
npm install

# Run everything
npm run dev:full

# Run individually
npm run server      # Node server
npm run dev         # React UI
cd python-api; .\run-api.ps1  # Python API
```

---

## 🧪 Testing

Try these examples:
- "I has a apple" → "I have an apple"
- "She dont likes apples" → "She doesn't like apples"
- "He go to school everyday" → "He goes to school every day"

---

## 💻 Tech Stack

- **Frontend**: React, Vite, TypeScript, Tailwind CSS, shadcn-ui
- **Backend**: Node.js, Express
- **API**: Python, FastAPI, Google Generative AI
- **AI**: Google Gemini Pro

---

## 📝 API Endpoints

**POST /predict**
```json
{
  "text": "your text here"
}
```

**Response**
```json
{
  "corrected_text": "corrected text here"
}
```

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/376ab958-a006-4d2a-81ab-9ec257eb345b) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/376ab958-a006-4d2a-81ab-9ec257eb345b) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)

## Connecting the UI to your trained Kaggle model

This repo includes everything needed to integrate your T5 grammar correction model:
- Python FastAPI service (`python-api/api.py`) to serve your trained model
- Node.js Express server (`server/index.js`) to bridge the UI
- React UI that calls `/predict`

### Step-by-step integration

**1. Save your trained model from Kaggle**

In your Kaggle notebook, after training completes, save the model:

```python
# Save the trained model
happy_tt.save("model")

# Download the model folder to your local machine
# (Use Kaggle's "Download" button or notebook output)
```

**2. Copy the model to your project**

Place the downloaded `model` folder inside the `python-api` directory:
```
correct-charm/
  python-api/
    model/          ← Your trained model files go here
    api.py
    requirements.txt
```

**3. Start the Python API**

In PowerShell:
```powershell
# Option A: Use the included script (handles venv setup)
.\python-api\run-api.ps1

# Option B: Manual setup
cd python-api
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python api.py
```

The API starts on http://127.0.0.1:5000

**4. Start the Node server and UI**

In a new PowerShell terminal:
```powershell
# Install Node dependencies (first time only)
npm install

# Set the Python API URL
$env:PYTHON_SERVICE_URL = "http://127.0.0.1:5000/predict"

# Start both Node server and Vite dev server
npm run dev:full
```

**5. Use the app**

Open http://localhost:8080 and click "Correct Grammar"!

### Alternative: Use Hugging Face

If you prefer to deploy your model to Hugging Face Hub instead:

```python
# In Kaggle, after training:
from huggingface_hub import login
login("YOUR_HF_TOKEN")

# Push model and tokenizer
happy_tt.save("model")
from transformers import AutoModelForSeq2SeqLM, AutoTokenizer
model = AutoModelForSeq2SeqLM.from_pretrained("./model")
tokenizer = AutoTokenizer.from_pretrained("t5-base")
model.push_to_hub("your-username/grammar-correction-t5")
tokenizer.push_to_hub("your-username/grammar-correction-t5")
```

Then point the Node server to it:
```powershell
$env:HUGGINGFACE_API_URL = "https://api-inference.huggingface.co/models/your-username/grammar-correction-t5"
$env:HUGGINGFACE_API_TOKEN = "YOUR_HF_TOKEN"
npm run server
npm run dev
```

### Architecture

```
User browser (port 8080)
  ↓ fetch('/predict')
Vite dev proxy
  ↓ forwards to
Node Express (port 8787)
  ↓ forwards to
Python FastAPI (port 5000)
  ↓ uses
Your trained T5 model
```

