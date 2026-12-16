# InsightPulse — Automated Statistical Data Profiler

A full-stack web application that performs automated exploratory data analysis (EDA) on numerical datasets. Users can input datasets to compute key statistical metrics, automatically detect outliers using the IQR method, and persist historical reports in a database.

<img width="846" height="1281" alt=" InsightPulse" src="https://github.com/user-attachments/assets/4073a44f-df15-45ea-8e01-22d827221423" />

# Features
**Complete Statistical Engine:** Calculates Mean, Median, Mode, Sample Variance, Standard Deviation (SD), Quartiles (Q1, Q3), and Interquartile Range (IQR).
**Automated Outlier Detection:** Uses Tukey's IQR rule (`Q1 - 1.5*IQR` and `Q3 + 1.5*IQR`) to flag anomalous data points.
**Persistent History:** Stores every analysis report with timestamps in an SQLite database via SQLAlchemy ORM.
**Modern Decoupled Architecture:** RESTful Flask API backend paired with a responsive React + Tailwind CSS frontend.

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
