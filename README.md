# 🏥 College Dispensary Management System

A comprehensive MERN stack-based web application designed to digitalize and simplify dispensary operations within a college environment. This system serves as a centralized platform for managing student health records, medicine inventory, staff tasks, and emergency communications.

---

## � Demo Access

To explore the features of the system, you can use the following demo accounts:

### 👨‍💼 Admin Account
- **Email:** `bikubhanja@rbs.in`
- **Password:** `besbeshelaje`

### 🎓 Student Account
- **Email:** `sibuspd@gmail.com`
- **Password:** `12345`

---

## ✨ Key Features

- **🔐 Secure Authentication**: Role-based login and registration system with OTP recovery via email.
- **👥 Role-Based Access Control (RBAC)**: Distinct interfaces and permissions for **Students**, **Staff**, and **Admins**.
- **💊 Inventory Management**: Real-time tracking of medicine stock with automated updates based on usage.
- **📜 Health Records**: Individual student medicine usage history and health profiles.
- **🏥 Emergency Lookup**: Directory of nearby hospitals and facilities for quick emergency access.
- **📰 Centralized Notifications**: Integrated system for news, events, and updates.
- **📊 Admin Dashboard**: Powerful control panel to manage users, stock, orders, and records.
- **🖼️ Gallery Management**: Interactive gallery to showcase event photos and dispensary activities.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: [React.js](https://reactjs.org/) (Vite)
- **Styling**: Vanilla CSS & [MUI Icons](https://mui.com/material-ui/material-icons/)
- **State Management**: React Hooks
- **Routing**: React Router DOM v7

### Backend
- **Server**: [Node.js](https://nodejs.org/) & [Express.js](https://expressjs.com/)
- **Database**: [MongoDB Atlas](https://www.mongodb.com/atlas/database)
- **Authentication**: JWT & BcryptJS
- **Communication**: [Nodemailer](https://nodemailer.com/) (OTP via Email)

---

## 📂 Project Structure

```text
├── backEnd/               # Node.js/Express.js server files
├── frontendDispensary/    # React.js/Vite frontend files
├── Screenshots/           # Project UI snapshots
└── README.md              # Main documentation
```

---

## ⚙️ Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas Account
- Gmail App Password (for OTP service)

### 1. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backEnd
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file and configure your credentials:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_gmail_app_password
   VITE_FRONTEND_URL=http://localhost:5173
   ```
4. Start the server:
   ```bash
   npm run start
   ```

### 2. Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontendDispensary
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file:
   ```env
   VITE_BACKEND_URL=http://localhost:5000
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

---

## 📸 Screenshots

| Homepage | Admin Dashboard |
|---|---|
| ![Homepage](Screenshots/Homepage.jpg) | ![Admin Dashboard](Screenshots/Admin%20Dashboard.jpg) |

| Manage Medicines | Student Profile |
|---|---|
| ![Manage Medicines](Screenshots/Manage%20Medicines.jpg) | ![Student Profile](Screenshots/Student%20Profile%20Page.jpg) |

---

## 👨‍💻 Author
***Atul Yadav***

---

## 📄 License
This project is licensed under the **ISC License**.
