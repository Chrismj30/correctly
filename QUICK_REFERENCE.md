# 🎯 Quick Reference - Grammar Correction App

## 🚀 Start the App

```powershell
npm run dev:full
```

Opens at: **http://localhost:8080**

---

## 🔌 API Endpoints

### Python API (Port 5000)

**POST /predict**
```json
// Request
{
  "text": "I has a apple"
}

// Response
{
  "corrected_text": "I have an apple"
}
```

**GET /health**
```json
{
  "status": "healthy"
}
```

---

## 📦 Tech Stack

- **Frontend**: React + Vite + shadcn-ui
- **Backend**: Node.js Express (Proxy)
- **API**: Python FastAPI
- **AI**: Google Gemini Pro API

---

## 🎨 Features

✅ Real-time grammar correction  
✅ Clean, modern UI  
✅ Fast API responses  
✅ No model downloads needed  
✅ Powered by advanced AI  

---

## 📝 Example Usage

### Via UI:
1. Open http://localhost:8080
2. Type your text
3. Click "Correct Grammar"
4. See results instantly

### Via API:
```bash
curl -X POST http://localhost:5000/predict \
  -H "Content-Type: application/json" \
  -d '{"text":"She dont likes apples"}'
```

---

## 🔧 Troubleshooting

**Port already in use?**
```powershell
# Kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

**Dependencies not installed?**
```powershell
# Node dependencies
npm install

# Python dependencies
cd python-api
pip install -r requirements.txt
```

---

## 🎉 That's It!

Simple, fast, and powerful grammar correction! 🚀
