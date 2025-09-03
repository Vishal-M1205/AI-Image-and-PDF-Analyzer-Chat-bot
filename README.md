# 🤖 AI Image and PDF Analyzer Chatbot  

The **AI Image and PDF Analyzer Chatbot** is an intelligent tool that lets users upload PDFs and images for instant analysis. It extracts text, summarizes content, and answers queries in real time through a chatbot interface. Built with **React** (frontend) and **Flask** (backend), the system integrates **OCR** and **PDF parsing** for accurate content extraction, with **SQLite authentication** for secure access.  

---

## 🚀 Features  
- 📄 Extract and summarize text from PDFs  
- 🖼️ Perform OCR on images to retrieve text  
- 💬 Chatbot interface for Q&A and insights  
- 🔐 Secure login system with SQLite  
- ⚛️ Modern frontend built with React + TailwindCSS  

---

## 🛠️ Tech Stack  
- **Frontend:** React, TailwindCSS  
- **Backend:** Flask (Python)  
- **Database:** SQLite  
- **Libraries/Tools:** pdfplumber, PyMuPDF, OCR (Tesseract/Google API)  

---

## 📂 Project Structure  
project/
├── client/ # React frontend
├── server/ # Flask backend
│ ├── main.py # Entry point
│ ├── routes/ # API routes
│ ├── models/ # Database models
│ └── utils/ # PDF & Image analyzers
├── screenshots/ # Project screenshots
├── README.md
└── .gitignore

## Screenshots

<p align="center"> <img src="screenshots/1.png" width="250"/> <img src="screenshots/2.png" width="250"/> <img src="screenshots/3.png" width="250"/> </p> <p align="center"> <img src="screenshots/4.png" width="250"/> <img src="screenshots/5.png" width="250"/>  </p>

---

## ⚡ Installation & Setup  

### 1. Clone the repo  
```bash
git clone https://github.com/your-username/ai-pdf-image-analyzer.git
cd ai-pdf-image-analyzer

backend setup

cd server
python -m venv venv
source venv/bin/activate   # (Windows: venv\Scripts\activate)
pip install -r requirements.txt
python main.py


frontend

cd client
npm install
npm start

```
