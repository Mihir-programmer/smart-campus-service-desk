import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import '../../css/Admin.css'; 

const ManageCategories = () => {
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');

    const userString = localStorage.getItem('user');
    const currentUser = userString ? JSON.parse(userString) : null;

    useEffect(() => {
        if (!currentUser || currentUser.role !== 'Admin') {
            navigate('/');
            return;
        }
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/categories');
            if (!res.ok) throw new Error('Failed to fetch categories');
            const data = await res.json();
            setCategories(data);
        } catch (err) {
            toast.error('Could not load categories.');
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        if (!name.trim()) return;

        try {
            const res = await fetch('http://localhost:5000/api/categories', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, description })
            });

            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.error || 'Failed to create category');
            }

            const newCategory = await res.json();
            
            setCategories([newCategory, ...categories]);
            setName('');
            setDescription('');
            
            toast.success('Category created!', { style: { background: '#333', color: '#fff' } });
        } catch (err) {
            toast.error(err.message, { style: { background: '#ff4757', color: '#fff' } });
        }
    };

    const handleDelete = async (id, categoryName) => {
        if (!window.confirm(`Are you sure you want to delete "${categoryName}"?`)) return;

        try {
            const res = await fetch(`http://localhost:5000/api/categories/${id}`, {
                method: 'DELETE'
            });

            if (!res.ok) throw new Error('Failed to delete category');

            setCategories(categories.filter(cat => cat._id !== id));
            
            toast('Category deleted', { icon: '🗑️', style: { background: '#333', color: '#fff' } });
        } catch (err) {
            toast.error(err.message);
        }
    };

    return (
        <div className="admin-wrapper">

            {/* TOP CARD: CREATE NEW CATEGORY */}
            <div className="admin-card" style={{ marginBottom: '30px' }}>
                <div className="admin-header">
                    <h2 style={{ margin: 0, color: '#1e293b' }}>Create New Category</h2>
                    <button onClick={() => navigate('/admin')} className="btn-back">← Back to Dashboard</button>
                </div>

                <form onSubmit={handleCreate}>
                    <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
                        <div style={{ flex: 1 }}>
                            <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', fontWeight: 'bold', color: '#64748b', textTransform: 'uppercase' }}>Category Name</label>
                            <input 
                                type="text" 
                                placeholder="e.g., Network & Wi-Fi" 
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ccc', outline: 'none' }}
                            />
                        </div>
                        <div style={{ flex: 2 }}>
                            <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', fontWeight: 'bold', color: '#64748b', textTransform: 'uppercase' }}>Description (Optional)</label>
                            <input 
                                type="text" 
                                placeholder="e.g., Router, Internet & Switch issues" 
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ccc', outline: 'none' }}
                            />
                        </div>
                    </div>
                    <button type="submit" style={{ padding: '10px 24px', backgroundColor: '#4d56e5', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>
                        + Create Category
                    </button>
                </form>
            </div>

            {/* BOTTOM CARD: EXISTING CATEGORIES TABLE */}
            <div className="admin-card">
                <h3 style={{ marginBottom: '20px', color: '#1e293b' }}>Existing Service Categories</h3>
                
                <div className="admin-table-container">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Category Name</th>
                                <th>Description</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {categories.map((cat, index) => (
                                <tr key={cat._id}>
                                    <td style={{ fontWeight: 'bold', color: '#0f172a' }}>{index + 1}</td>
                                    <td style={{ color: '#4d56e5', fontWeight: '600' }}>{cat.name}</td>
                                    <td>{cat.description || '--'}</td>
                                    <td>
                                        <button 
                                            className="btn-danger"
                                            onClick={() => handleDelete(cat._id, cat.name)}
                                            style={{ padding: '8px 15px', marginTop: 0, width: 'auto', fontSize: '13px' }}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {categories.length === 0 && (
                                <tr>
                                    <td colSpan="4" style={{ textAlign: 'center', padding: '30px', color: '#94a3b8' }}>
                                        No categories found. Create one above!
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ManageCategories;