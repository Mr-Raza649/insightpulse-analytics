# InsightPulse — Automated Statistical Data Profiler

A full-stack web application that performs automated exploratory data analysis (EDA) on numerical datasets. Users can input datasets to compute key statistical metrics, automatically detect outliers using the IQR method, and persist historical reports in a database.

<img width="846" height="1281" alt=" InsightPulse" src="https://github.com/user-attachments/assets/4073a44f-df15-45ea-8e01-22d827221423" />

# Features
**Complete Statistical Engine:** Calculates Mean, Median, Mode, Sample Variance, Standard Deviation (SD), Quartiles (Q1, Q3), and Interquartile Range (IQR).
**Automated Outlier Detection:** Uses Tukey's IQR rule (`Q1 - 1.5*IQR` and `Q3 + 1.5*IQR`) to flag anomalous data points.
**Persistent History:** Stores every analysis report with timestamps in an SQLite database via SQLAlchemy ORM.
**Modern Decoupled Architecture:** RESTful Flask API backend paired with a responsive React + Tailwind CSS frontend.


## 🏗️ System Architecture & Data Flow

<img width="1344" height="756" alt="image_e8bbef51" src="https://github.com/user-attachments/assets/e6c9504d-bef8-448b-90ad-2d73f8852430" />

### How It Works (End-to-End Pipeline)
1. **User Input & Sanitization (`App.jsx`):** User inputs a dataset name and comma-separated values. React parses, trims, and validates the numeric array before sending a `POST` request via `fetch()`.
2. **API Routing (`app.py`):** Flask validates CORS headers, parses the incoming JSON payload via `request.get_json()`, and delegates computation to the analytics engine.
3. **Statistical Engine (`stats_engine.py`):** NumPy and SciPy compute Mean, Median, Mode, Sample Variance, Standard Deviation, Quartiles (`Q1`, `Q3`), and `IQR`, then flag outliers using Tukey's rule (`Q1 - 1.5*IQR` to `Q3 + 1.5*IQR`).
4. **Database Persistence (`models.py`):** SQLAlchemy ORM maps the results to the `AnalysisRecord` model and commits the transaction to `insightpulse.db` (SQLite).
5. **JSON Response (`app.py`):** The server serializes the saved record and returns an `HTTP 201 Created` JSON payload.
6. **Reactive UI Update (`App.jsx`):** React updates `useState` hooks to render the 6 metric cards, outlier alerts, and refreshes the historical logs table.


## Tech Stack
**Backend:** Python, Flask, Flask-SQLAlchemy, Flask-CORS, NumPy, SciPy
**Frontend:** React (Vite), Tailwind CSS
**Database:** SQLite

## Installation & Local Setup

### 1. Clone the Repository
```bash
git clone https://github.com
cd insightpulse-analytics
```

### 2. Backend Setup (Flask API)
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python3 app.py
```
*The Flask server will start on `http://localhost:5001`.*

### 3. Frontend Setup (React + Tailwind)
Open a new terminal window:
```bash
cd frontend
npm install
npm run dev
```
*The React app will run on `http://localhost:5173`.*
