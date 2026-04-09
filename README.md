# 🚀 Edurisk — Predictive Student Risk & Performance

> Smart predictions to identify at-risk students and improve outcomes — AI-driven, production-ready.
>
> 🔗 Live demo: https://vinodsaini.netlify.app/

[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen?style=for-the-badge&logo=netlify&labelColor=2b9348)](https://vinodsaini.netlify.app/)
[![GitHub Stars](https://img.shields.io/github/stars/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME?style=for-the-badge)](https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME/stargazers)
[![GitHub Forks](https://img.shields.io/github/forks/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME?style=for-the-badge)](https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME/network/members)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)
[![Python](https://img.shields.io/badge/Python-3.9%2B-blue?style=for-the-badge&logo=python)]
[![FastAPI](https://img.shields.io/badge/FastAPI-%F0%9F%92%BB-green?style=for-the-badge&logo=fastapi)]
[![React](https://img.shields.io/badge/React-%2320232a-blue?style=for-the-badge&logo=react)]
[![Docker](https://img.shields.io/badge/Docker-%230db7ed-blue?style=for-the-badge&logo=docker)]

---

## Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Live Demo](#live-demo)
- [Screenshots](#screenshots)
- [Getting Started](#getting-started)
  - [Clone repository](#clone-repository)
  - [Backend setup](#backend-setup)
  - [Frontend setup](#frontend-setup)
  - [Docker (optional)](#docker-optional)
- [Usage](#usage)
- [API Reference](#api-reference)
- [Folder Structure](#folder-structure)
- [Future Improvements](#future-improvements)
- [Author](#author)
- [Social Links](#social-links)
- [License](#license)

---

## About

Edurisk is an AI/ML-powered application that predicts student risk and performance to help educators proactively intervene. It combines data-driven machine learning models with an intuitive web UI so institutions can identify at-risk learners early and provide targeted support.

Ideal for portfolio demonstrations and placement interviews — demonstrates full-stack ML engineering, API design, containerization, and frontend UX.

---

## Features

- ✅ Predict student risk / performance using supervised learning (classification/regression)
- ✅ Robust REST API for model inference with health checks
- ✅ Data preprocessing & feature engineering pipeline ready for experimentation
- ✅ Model training scripts with versioned artifacts
- ✅ Interactive React dashboard for visualizing predictions & insights
- ✅ Dockerized services for easy deployment
- ✅ Example notebooks and evaluation metrics (ROC, precision/recall, confusion matrix)

---

## Tech Stack

| Layer               | Tech                                                                       |
| ------------------- | -------------------------------------------------------------------------- |
| Backend             | Python, FastAPI or Flask, scikit-learn / XGBoost / LightGBM, Pandas, NumPy |
| Frontend            | React, Vite, Tailwind CSS                                                  |
| DevOps / Deployment | Docker, Docker Compose, Netlify (frontend)                                 |
| Data                | CSV, Pandas pipelines, Jupyter Notebooks                                   |

---

## Live Demo

Access the deployed demo here:  
🔗 https://vinodsaini.netlify.app/

(Use the demo to explore the UI, upload sample data, and see inference results.)

---

## Screenshots

Below are screenshots from the app. If you add or replace images in `src/assets/screenshots/`, the README will reference them automatically.

<div align="center">
	<img src="src/assets/screenshots/1.png" alt="Screenshot 1" width="45%" style="margin:8px" />
	<img src="src/assets/screenshots/2.png" alt="Screenshot 2" width="45%" style="margin:8px" />
	<br />
	<img src="src/assets/screenshots/3.png" alt="Screenshot 3" width="45%" style="margin:8px" />
	<img src="src/assets/screenshots/4.png" alt="Screenshot 4" width="45%" style="margin:8px" />
</div>

### Captions

- **Homepage / Dashboard** — High-level metrics and quick filters.
- **Student Prediction** — Input features and individual risk score.
- **Model Evaluation** — ROC / confusion matrix and performance metrics.
- **Export / Reports** — CSV export and downloadable reports.

---

## Getting Started

### Clone repository

```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME
```

### Backend setup

(Backend lives in `backend/`. Examples use `venv` — adapt to your environment.)

```bash
cd backend
python -m venv .venv
# Windows
.venv\Scripts\activate
# macOS / Linux
# source .venv/bin/activate

pip install -r requirements.txt
# If using FastAPI:
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
# If using Flask:
# export FLASK_APP=app
# flask run --host=0.0.0.0 --port=8000
```

Setup notes:

- Place trained model artifact in `backend/models/` or run `python scripts/train.py` to train a fresh model.
- Configure env vars via `.env` (e.g., MODEL_PATH, SECRET_KEY).

### Frontend setup

(Frontend lives in `frontend/`.)

```bash
cd frontend
# install dependencies
npm install
# run dev server
npm run dev
# build for production
npm run build
```

### Docker (optional)

Run both services with Docker Compose:

```bash
# from project root
docker-compose up --build
```

This will build `backend` and `frontend` images and run them; adapt ports in `docker-compose.yml`.

---

## Usage

- Backend server runs on `http://localhost:8000` (default).
- Frontend dev server runs on `http://localhost:3000` or Vite default.
- To infer risk:
  1.  Use the frontend UI to upload student features or enter manually.
  2.  Or call the API endpoint (example below) to get predictions.

Example: call prediction API via curl

```bash
curl -X POST "http://localhost:8000/api/predict" \
	-H "Content-Type: application/json" \
	-d '{
		"student_id": "S123",
		"features": {
			"attendance": 0.85,
			"avg_grade": 72.5,
			"assignments_completed": 0.9,
			"engagement_score": 0.6
		}
	}'
```

Sample response:

```json
{
  "student_id": "S123",
  "risk_score": 0.78,
  "risk_label": "High",
  "explanations": {
    "attendance": -0.25,
    "avg_grade": -0.15,
    "engagement_score": -0.3
  }
}
```

---

## API Reference

Base URL: `http://<host>:8000/api`

- GET `/api/health`
  - Returns application health and model status.

- POST `/api/predict`
  - Body: JSON with `student_id` and `features` object.
  - Returns: JSON with `risk_score`, `risk_label`, and optional feature importances/explanations.

- POST `/api/batch_predict`
  - Accepts CSV or JSON list for bulk inference (returns CSV/JSON).

- POST `/api/train` (protected / optional)
  - Trigger model training pipeline (useful for demos; secure in production).

(Adjust paths and payloads to your actual implementation in `backend/`.)

---

## Folder Structure

```
.
├─ backend/                 # Python API, models, training scripts
│  ├─ app/
│  │  ├─ main.py            # FastAPI / Flask entrypoint
│  │  ├─ routes.py
│  │  └─ models.py
│  ├─ scripts/
│  │  └─ train.py
│  ├─ notebooks/
│  └─ requirements.txt
├─ frontend/                # React app (Vite)
│  ├─ src/
│  ├─ public/
│  └─ package.json
├─ src/assets/screenshots/  # App screenshots (1.png .. 4.png)
├─ docker-compose.yml
├─ Dockerfile.backend
├─ Dockerfile.frontend
└─ README.md
```

---

## Future Improvements

- Integrate explainable AI (SHAP/LIME) per-prediction to increase transparency.
- Add RBAC and authentication for instructor/admin roles.
- Model registry & CI for automatic retraining and model governance.
- Real-time streaming features (engagement events) and online learning.
- More robust dataset with non-academic features (socio-economic, counseling interactions).
- Add end-to-end tests, monitoring, and telemetry for production readiness.

---

## Author

**Vinod Saini**  
Passionate ML engineer & full-stack developer — building practical AI solutions for education.

---

## Social Links

- GitHub: https://github.com/YOUR_GITHUB_USERNAME
- LinkedIn: https://www.linkedin.com/in/YOUR_LINKEDIN_HANDLE

Replace placeholders above with your real profile links.

---

## License

This project is released under the MIT License. See [LICENSE](LICENSE) for details.

---

If you'd like, I can replace the badge placeholders with your real GitHub repo details and commit the change.
