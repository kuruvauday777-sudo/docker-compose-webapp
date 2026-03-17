# 🚀 Full Stack Dockerized Application

## 📌 Project Overview
This project is a full-stack web application built using:
- Frontend: Node.js (Express)
- Backend: Flask (Python)
- Containerization: Docker & Docker Compose

The application allows users to submit their name through a form, which is sent to the backend API and displayed as a response.

---

## 🧩 Project Structure

flask-node-docker-app/

├── frontend/
│   ├── app.js
│   ├── package.json
│   ├── views/
│   │   ├── index.html
│   │   └── style.css
│   └── Dockerfile

├── backend/
│   ├── app.py
│   ├── requirements.txt
│   └── Dockerfile

├── docker-compose.yml
└── .gitignore

---

## ⚙️ Technologies Used
- Node.js (Express)
- Flask (Python)
- Docker
- Docker Compose
- HTML & CSS

---

## 🔄 How It Works
1. User opens the frontend in a browser.
2. User enters their name in the form.
3. Frontend sends a POST request to the backend.
4. Backend processes the request.
5. Response is sent back and displayed.

---

## 🐳 Docker Setup

### Build and Run Containers
docker-compose up --build

---

## 🌐 Access the Application
http://localhost:3000

---

## 🧪 Testing
- Enter your name in the form
- Click submit
- Output: Hello <your name>, data received successfully!

---

## 📦 Docker Hub Images
- Frontend Image: https://hub.docker.com/r/YOUR_USERNAME/frontend
- Backend Image: https://hub.docker.com/r/YOUR_USERNAME/backend

---

## 🔗 GitHub Repository
https://github.com/YOUR_USERNAME/YOUR_REPO_NAME

---

## ⚠️ Important Notes
- Frontend communicates with backend using http://backend:5000
- Docker Compose handles networking automatically




