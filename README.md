# 🚗 Car Resale Price Prediction System

A full-stack machine learning web application that predicts the resale price of a car based on key features such as present price, kilometers driven, and number of previous owners. The project integrates a machine learning regression model with a modern web interface and a Python backend.

---

## 📌 Project Overview

Car resale price estimation is a common real-world problem in the automobile industry. This project aims to provide an accurate and user-friendly system that helps users estimate the resale value of a car using historical data and machine learning techniques.

The application allows users to input car-related details through a web interface and instantly receive a predicted resale price.

---

## 🛠️ Technologies Used

### 🔹 Frontend
- React
- TypeScript
- Vite
- Tailwind CSS

### 🔹 Backend
- Python
- Flask
- Flask-CORS

### 🔹 Machine Learning
- Pandas
- NumPy
- Scikit-learn
- Matplotlib

---

## 🧠 Machine Learning Approach

- Data preprocessing and cleaning
- Feature selection and transformation
- Regression model training
- Model evaluation
- Model serialization using Pickle
- Real-time prediction via REST API

---

## 📂 Project Structure

CarSalesPredictionModal/
│
├── backend/
│ ├── app.py
│ ├── model/
│ │ └── car_price_model.pkl
│ ├── requirements.txt
│ └── run.py
│
├── frontend/
│ └── car-vision-engine-main/
│ ├── index.html
│ ├── package.json
│ ├── vite.config.ts
│ ├── tailwind.config.ts
│ ├── src/
│ │ ├── main.tsx
│ │ ├── App.tsx
│ │ ├── pages/
│ │ │ └── Index.tsx
│ │ ├── components/
│ │ └── lib/
│ └── public/
│
└── README.md


---

## ⚙️ Setup Instructions

### ✅ Prerequisites
- Python 3.9+
- Node.js (v18+ recommended)
- npm

---

## ▶️ Backend Setup (Flask)

1. Navigate to backend folder:
```bash
cd backend
Install dependencies:

pip install -r requirements.txt
Run the Flask server:

python run.py
Backend will start at:

http://127.0.0.1:5000
▶️ Frontend Setup (React)
Navigate to frontend folder:

cd frontend/car-vision-engine-main
Install dependencies:

npm install
Start development server:

npm run dev
Frontend will start at:

http://localhost:5173
🔗 API Endpoint
Predict Car Price
URL: /predict
Method: POST
Content-Type: application/json

Sample Request:

{
  "present_price": 5.5,
  "kms_driven": 45000,
  "owner": 1
}
Sample Response:

{
  "prediction": 4.12
}
🎯 Features
User-friendly interface

Real-time price prediction

Machine learning regression model

Clean frontend-backend separation

Scalable architecture

🌍 Real-World Applications
Online car resale platforms

Used car dealerships

Price comparison tools

Automobile market analysis

🚀 Future Enhancements
Add more features (fuel type, transmission, brand, year)

Improve model accuracy

User authentication

Database integration

Cloud deployment

📸 Screenshots
(Add screenshots of UI, prediction result, and architecture diagram here)

👨‍🎓 Author
Bhavesh Chaudhary
Student Project – Machine Learning & Web Development
