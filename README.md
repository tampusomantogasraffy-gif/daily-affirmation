hi po

# MindBloom

MindBloom is a full-stack affirmation web application built using Node.js, Express.js, JSON Server, JWT Authentication, and Vanilla JavaScript following the MVC Architecture.

---

# Features

- User Signup/Login
- Password Hashing using bcrypt
- JWT Authentication
- Protected Routes
- Full CRUD Operations
- Per-user affirmations
- Analytics Dashboard
- Responsive UI

---

# MVC Architecture

This project follows the MVC (Model-View-Controller) pattern:

- Models → Handle data access logic through Axios + JSON Server
- Controllers → Handle application/business logic
- Routes → Handle API endpoints and routing

---

# Tech Stack

Backend:
- Node.js
- Express.js
- JSON Server
- JWT
- bcryptjs

Frontend:
- HTML
- TailwindCSS
- Vanilla JavaScript

---

# Installation

## Install Dependencies

```bash
npm install
```

---

# Run JSON Server

h
npx json-server db.json --port 3000
```
`
---

# Run Backend

```bash
node backend/server.js
```


---

# API Base URL

```bash
http://localhost:5000/api
```

---

# Authentication

Protected routes require JWT token:

```bash
Authorization: Bearer YOUR_TOKEN
```

---

# CRUD Endpoints

## Authentication

POST /api/auth/signup

POST /api/auth/login

---

## Affirmations

GET /api/affirmations

POST /api/affirmations

PUT /api/affirmations/:id

DELETE /api/affirmations/:id
IF GUSTO KA MAG TRY UG CRUD, DO IT IN THUNDER CLIENT:
kaning lightning bolt nga naay lingin na icon sa left sidebar 

-do not forget to copy the TOKEN

ANG TOKEN is mao ni sha ang makita nimosa result sa thunder client if done naka buhat ug account sa sign in
--then sa login napud ka fill out the TOKEN with Bearer key
--tapos update dayun, delete.
--after sa account, sa affirmation napud with the same account
--create, update, delete affirmation



Frontend (HTML/CSS/JS)
        │
        ▼
 REST API Requests
        │
        ▼
Routes Layer
(routes/*.js)
        │
        ▼
Controllers Layer
(controllers/*.js)
        │
        ▼
Models Layer
(models/*.js)
        │
        ▼
JSON Server (db.json)


