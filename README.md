# Personal Portfolio Website

A full-stack personal portfolio website developed to showcase my profile, education, technical skills, and projects.

## Live Demo

[Visit My Portfolio](https://keerthana-personal-portfolio-fronte.vercel.app)

## About the Project

This portfolio website presents my academic background, technical skills, projects, and contact information. It uses a frontend interface connected to a backend API and a cloud database.

## Technologies Used

**Frontend**
- HTML5
- CSS3
- JavaScript

**Backend**
- Node.js
- Express.js
- REST API

**Database**
- TiDB Cloud (MySQL-compatible)

**Deployment and Version Control**
- Vercel
- GitHub
- Git

## Features

- Personal profile and introduction
- Education details
- Technical skills showcase
- Dynamic project listing from TiDB Cloud
- Contact form with database storage
- Backend REST API integration
- Live deployment using Vercel

## My Projects

### 1. Telco_Churn_Prediction
A student performance and personalized study assistant designed to analyze the churn.

### 2. Hospital Management System
A software application designed to organize hospital information and support basic hospital management operations.

### 3. Personal Portfolio Website
A personal website developed to showcase my skills, projects, education and profile using web technologies.

## Project Structure

```text
personal-portfolio/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── profile.png.png
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── contact.js
│   ├── routers/
│   │   ├── contactRouters.js
│   │   └── projectRouters.js
│   ├── server.js
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/keerthanamurugan3110-cpu/keerthana-personal-portfolio.git
```

### 2. Install Backend Dependencies

```bash
cd personal-portfolio/backend
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the backend folder.

Add your own database connection details:

```env
DB_HOST=your_tidb_host
DB_USER=your_tidb_username
DB_PASSWORD=your_tidb_password
DB_NAME=portfolio
DB_PORT=4000
DB_SSL=true
PORT=5000
```

Do not upload your `.env` file or database credentials to GitHub.

### 4. Start the Backend

```bash
node server.js
```

Backend runs locally at:

`http://localhost:5000`

### 5. Open the Frontend

Open `frontend/index.html` using VS Code Live Server or another local web server.

## Deployment

- Frontend: Vercel
- Backend: Vercel
- Database: TiDB Cloud

## Author

**KEERTHANA K M**

BE Computer Science and Engineering – 3rd Year

Government Engineering College, Bargur

Email: keerthanamurugan3110@gmail.com

GitHub: [keerthanamurugan3110-cpu](https://github.com/keerthanamurugan3110-cpu)
