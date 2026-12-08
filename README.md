# Poster Studio AI — Starter Project

A cross-platform poster maker starter: React/Vite web app, Capacitor Android wrapper,
and Python/FastAPI backend.

## Requirements
- Node.js 20+
- Python 3.10+
- Android Studio (only for Android builds)

## 1. Start the backend
```bash
cd backend
python -m venv .venv
# Windows:
.venv\Scripts\activate
# macOS/Linux:
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```
Backend health check: http://127.0.0.1:8000/health

## 2. Start the web app
Open another terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## 3. Android setup
After the web app works:
```bash
cd frontend
npm install
npm run build
npx cap add android
npx cap sync android
npx cap open android
```
Use Android Studio to run on an emulator or connected device.

## Current starter scope
- Responsive dashboard
- Category selection
- Poster brief form
- Backend health-check integration
- Initial multilingual UI labels
- Capacitor configuration

## Next milestones
1. Build the editable canvas with Fabric.js.
2. Add template data and template previews.
3. Add a secure AI image-generation endpoint.
4. Add project saving and export.
5. Add authentication and cloud storage.

## Important
Do not put API keys in frontend code. Keep provider keys in backend environment variables.
