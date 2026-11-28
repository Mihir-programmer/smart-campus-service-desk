# Smart Campus Service & Repair Desk

A full-stack campus maintenance and repair tracking web application built with the MERN stack. It streamlines issue reporting and resolution across campus with dedicated dashboards and role-based access control for **Students**, **Technicians**, and **Admins**.

## Features

- **Role-Based Access Control (RBAC):** Separate authentication and workspace views for Students, Technicians, and Administrators.
- **Student Portal:** Submit new maintenance/repair tickets by category and track live resolution status (`StudentDashboard`, `CreateTicket`).
- **Technician Workspace:** View assigned repair requests, inspect ticket details, and update job progress (`TechDashboard`, `TicketDetails`).
- **Admin Dashboard:** Manage campus users, maintenance categories, and system-wide ticket assignments (`AdminDashboard`, `ManageUsers`, `ManageCategories`).

## Tech Stack

- **Frontend:** React.js (Vite), React Router, Custom CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose ODM)

## Project Structure

```text
smart-campus-service-desk/
├── backend/
│   ├── models/          # Mongoose schemas (User, Ticket, Category)
│   ├── routes/          # Express API routes (user, ticket, category, admin)
│   └── index.js         # Server entry point
└── frontend/
    ├── public/          # Static assets
    └── src/
        ├── components/  # Reusable UI components (Navbar)
        ├── css/         # Component & dashboard stylesheets
        └── pages/       # Role-specific views (admin, student, technician)
```

## Local Setup

### 1. Clone the Repository
```bash
git clone [https://github.com/Mihir-programmer/smart-campus-service-desk.git](https://github.com/Mihir-programmer/smart-campus-service-desk.git)
cd smart-campus-service-desk
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file inside `backend/` with your configuration:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend server:
```bash
npm start
```

### 3. Frontend Setup
Open a new terminal in the project root:
```bash
cd frontend
npm install
npm run dev
```
