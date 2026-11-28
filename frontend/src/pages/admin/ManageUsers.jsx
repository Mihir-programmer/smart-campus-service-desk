import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import '../../css/Admin.css'; 

const ManageUsers = () => {
    const [usersList, setUsersList] = useState([]);
    const [error, setError] = useState('');

    const navigate = useNavigate();
    const userString = localStorage.getItem('user');
    const currentUser = userString ? JSON.parse(userString) : null;

    const fetchUsers = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/admin/users');
            if (!response.ok) throw new Error('Failed to load users');
            const data = await response.json();
            setUsersList(data);
        } catch (err) {
            setError("Could not load users.");
        }
    };

    useEffect(() => {
        if (!currentUser || currentUser.role !== 'Admin') {
            navigate('/');
            return;
        }
        fetchUsers();
    }, []);

    const handleRoleChange = async (userId, newRole) => {
        try {
            const response = await fetch(`http://localhost:5000/api/admin/users/${userId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ role: newRole })
            });

            if (!response.ok) throw new Error('Failed to update role');
            
            setUsersList((prevUsers) => 
                prevUsers.map((user) => 
                    user._id === userId ? { ...user, role: newRole } : user
                )
            );

            toast.success("User role updated successfully!", { style: { background: '#333', color: '#fff' } });
        } catch (err) {
            toast.error(err.message);
        }
    };

    const handleDeleteUser = async (userId) => {
        if (!window.confirm("Are you sure you want to permanently delete this user?")) return;

        try {
            const response = await fetch(`http://localhost:5000/api/admin/users/${userId}`, {
                method: 'DELETE'
            });

            if (!response.ok) throw new Error('Failed to delete user');

            setUsersList((prevUsers) => prevUsers.filter((user) => user._id !== userId));

            toast('User deleted successfully!', { icon: '🗑️', style: { background: '#333', color: '#fff' } });
        } catch (err) {
            toast.error(err.message);
        }
    };

    const getRoleClass = (role) => {
        if (role === 'Admin') return 'role-admin';
        if (role === 'Technician') return 'role-tech';
        return 'role-student';
    };

    return (
        <div className="admin-wrapper">
            <div className="admin-card">
                <div className="admin-header">
                    <h2 style={{ margin: 0, color: '#1e293b' }}>Manage Campus Users</h2>
                    <button onClick={() => navigate('/admin')} className="btn-back">← Back to Dashboard</button>
                </div>

                {error && <p style={{ color: '#ff4757', fontWeight: 'bold' }}>{error}</p>}

                <div className="admin-table-container">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Current Role</th>
                                <th>Change Role</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {usersList.map((user) => (
                                <tr key={user._id}>
                                    <td style={{ fontWeight: '600' }}>{user.name}</td>
                                    <td>{user.email}</td>
                                    <td>
                                        <span className={`role-badge ${getRoleClass(user.role)}`}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td>
                                        <select
                                            value={user.role}
                                            onChange={(e) => handleRoleChange(user._id, e.target.value)}
                                            disabled={user._id === currentUser._id}
                                            style={{ cursor:'pointer',padding: '8px', borderRadius: '8px', border: '1px solid #ccc', outline: 'none' }}
                                        >
                                            <option value="Student">Student</option>
                                            <option value="Technician">Technician</option>
                                            <option value="Admin">Admin</option>
                                        </select>
                                    </td>
                                    <td>
                                        <button
                                            className="btn-danger"
                                            onClick={() => handleDeleteUser(user._id)}
                                            disabled={user._id === currentUser._id}
                                            style={{ 
                                                padding: '8px 15px', 
                                                marginTop: 0, 
                                                width: 'auto', 
                                                fontSize: '13px', 
                                                opacity: user._id === currentUser._id ? 0.5 : 1, 
                                                cursor: user._id === currentUser._id ? 'not-allowed' : 'pointer' 
                                            }}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ManageUsers;