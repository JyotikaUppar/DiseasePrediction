# 🩺 MediWare – AI-Powered Disease Prediction System

<p align="center">
  <img src="screenshots/home.png" alt="MediWare Home" width="100%">
</p>

<p align="center">
  <strong>Predict diseases from symptoms with Machine Learning.</strong><br>
  A modern healthcare platform that helps users analyze symptoms, predict possible diseases, and make informed healthcare decisions.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.10-blue?logo=python">
  <img src="https://img.shields.io/badge/Flask-Web%20Framework-black?logo=flask">
  <img src="https://img.shields.io/badge/Scikit--Learn-Machine%20Learning-orange?logo=scikitlearn">
  <img src="https://img.shields.io/badge/HTML5-Frontend-E34F26?logo=html5">
  <img src="https://img.shields.io/badge/CSS3-Styling-1572B6?logo=css3">
  <img src="https://img.shields.io/badge/JavaScript-Interactive-F7DF1E?logo=javascript">
</p>

---

# 📖 Overview

MediWare is an AI-powered healthcare web application that predicts diseases based on symptoms entered by the user.

The application combines Machine Learning with an intuitive user interface to provide fast disease predictions, helping users better understand their health conditions before consulting a medical professional.

> **Disclaimer:** This application is developed for educational purposes only and should not be considered a replacement for professional medical advice.

---

# ✨ Features

- 🩺 Disease prediction using Machine Learning
- 🔍 Search and select symptoms
- 📊 Ranked disease predictions
- 🎯 Confidence-based prediction results
- 💻 Clean and responsive UI
- ⚡ Fast prediction processing
- 📱 Mobile-friendly design
- 🎨 Modern healthcare dashboard

---

# 📸 Screenshots

## 🏠 Home Page

<p align="center">
<img src="screenshots/home.png" width="100%">
</p>

---

## 🩺 Disease Prediction Page

<p align="center">
<img src="screenshots/prediction.png" width="100%">
</p>

---

# 🛠️ Tech Stack

### Frontend

- HTML5
- CSS3
- JavaScript

### Backend

- Python
- Flask

### Machine Learning

- Scikit-Learn
- Pandas
- NumPy
- Pickle

---

# 📂 Project Structure

```text
DiseasePrediction/
│
├── static/
│   ├── css/
│   ├── js/
│   ├── images/
│   └── fonts/
│
├── templates/
│   ├── index.html
│   ├── prediction.html
│   └── layout.html
│
├── model/
│   ├── disease_model.pkl
│   ├── symptom_encoder.pkl
│   └── label_encoder.pkl
│
├── dataset/
│   ├── Training.csv
│   ├── Testing.csv
│   └── symptoms.csv
│
├── utils/
│   ├── predictor.py
│   ├── preprocess.py
│   └── helper.py
│
├── screenshots/
│   ├── home.png
│   └── prediction.png
│
├── app.py
├── train_model.py
├── requirements.txt
├── README.md
└── LICENSE
```

---

# ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/JyotikaUppar/DiseasePrediction.git
```

Go to the project directory

```bash
cd DiseasePrediction
```

Create a virtual environment (Optional)

Windows

```bash
python -m venv venv
venv\Scripts\activate
```

Linux / macOS

```bash
python3 -m venv venv
source venv/bin/activate
```

Install dependencies

```bash
pip install -r requirements.txt
```

Run the application

```bash
python app.py
```

Open your browser

```
http://127.0.0.1:5000/
```

---

# 🚀 How It Works

```
User selects symptoms
          │
          ▼
Input preprocessing
          │
          ▼
Machine Learning Model
          │
          ▼
Disease Prediction
          │
          ▼
Ranked Results
          │
          ▼
User receives prediction
```

---

# 🧠 Machine Learning Workflow

- Dataset preprocessing
- Feature encoding
- Model training
- Model evaluation
- Disease prediction
- Display ranked results

---

# 📊 Dataset

The model is trained using a symptom-based disease dataset containing:

- Disease names
- Clinical symptoms
- Encoded feature vectors

---

# 🎯 Future Improvements

- 👨‍⚕️ Doctor recommendation
- 🏥 Nearby hospitals
- 💊 Medicine suggestions
- 📄 PDF medical report
- 🌐 Multi-language support
- 🎤 Voice symptom input
- 🤖 AI medical chatbot
- 📈 Health history tracking

---

# 🤝 Contributing

Contributions are welcome!

1. Fork the repository

2. Create your feature branch

```bash
git checkout -b feature-name
```

3. Commit your changes

```bash
git commit -m "Added new feature"
```

4. Push to GitHub

```bash
git push origin feature-name
```

5. Open a Pull Request

---

# 📄 License

This project is licensed under the MIT License.

---

# 👩‍💻 Author

**Jyotika Uppar**

- GitHub: https://github.com/JyotikaUppar

---

# ⭐ Show Your Support

If you found this project useful, consider giving it a ⭐ on GitHub!

It motivates future improvements and helps others discover the project.
