# 🚀 HireNest - Recruitment Portal

HireNest is a modern recruitment portal developed using **React.js** and **Vite**, designed to connect job seekers with employers through a clean and responsive user interface.

The project has been containerized using **Docker** and deployed on **Render** using a production-ready **Nginx** server.

---

## 🌐 Live Demo

🔗 https://your-render-url.onrender.com

> Replace the above URL with your actual Render deployment URL.

---

## 📌 Features

- 🏠 Responsive Home Page
- 🔐 User Login Page
- 📂 Job Categories Page
- ⚡ Fast and Lightweight UI with React + Vite
- 📱 Mobile Friendly Design
- 🐳 Dockerized Application
- ☁️ Deployed on Render
- 🌍 Production Ready with Nginx

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- React Router DOM
- HTML5
- CSS3
- JavaScript (ES6)

### Deployment
- Docker
- Nginx
- Render

### Version Control
- Git
- GitHub

---

# 📂 Project Structure

```
HireNest
│
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   └── CategoriesPage.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
├── package.json
├── vite.config.js
└── README.md
```

---

# ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/ananthamdu99-svg/HireNest.git
```

Go to the project folder

```bash
cd HireNest
```

Install dependencies

```bash
npm install
```

Run the application

```bash
npm run dev
```

Open

```
http://localhost:5173
```

---

# 🐳 Docker

## Build Docker Image

```bash
docker build -t hirenest .
```

## Run Docker Container

```bash
docker run -d -p 8080:80 --name hirenest-container hirenest
```

Open

```
http://localhost:8080
```

---

# ☁️ Deployment

This application is deployed using **Render**.

Deployment Process:

1. Push project to GitHub
2. Connect GitHub repository to Render
3. Render builds Docker image
4. Nginx serves the production build
5. Live application is available online

---

# 📷 Screens

- Home Page
- Login Page
- Categories Page

(Add screenshots here)

---

# 📈 Future Enhancements

- User Registration
- Employer Dashboard
- Candidate Dashboard
- Resume Upload
- Job Application Tracking
- Search & Filters
- Email Notifications
- AI Resume Screening
- Admin Panel

---

# 👨‍💻 Author

**Ananthalakshmi Ponnaiah**

GitHub:
https://github.com/ananthamdu99-svg

LinkedIn:
(Add your LinkedIn URL)

---

# 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch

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

5. Create a Pull Request

---

# 📄 License

This project is licensed under the MIT License.

---

## ⭐ If you like this project

Give this repository a ⭐ on GitHub!
Application live demo : https://hirenest-2.onrender.com/ 