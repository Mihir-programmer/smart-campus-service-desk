import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast'; // 🚀 1. Import Toaster here

import Navbar from './components/Navbar';
import Login from './pages/Login';
import TicketDetails from './pages/TicketDetails';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageUsers from './pages/admin/ManageUsers';
import ManageCategories from './pages/admin/ManageCategories';
import StudentDashboard from './pages/student/StudentDashboard';
import CreateTicket from './pages/student/CreateTicket';
import TechDashboard from './pages/technician/TechDashboard';

function App() {
  return (
    <div>
      <Toaster position="top-right" /> {/* 🚀 2. Place it globally here! */}
      
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<ManageUsers />} />
        <Route path="/admin/categories" element={<ManageCategories />} />
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/create-ticket" element={<CreateTicket />} />
        <Route path="/technician" element={<TechDashboard />} />
        <Route path="/ticket/:id" element={<TicketDetails />} />
      </Routes>
    </div>
  );
}

export default App;