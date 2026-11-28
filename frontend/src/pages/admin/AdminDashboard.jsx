import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../css/Dashboard.css'; // Importing the premium design

const AdminDashboard = () => {
    const [tickets, setTickets] = useState([]);
    const [error, setError] = useState('');

    const navigate = useNavigate();
    const userString = localStorage.getItem('user');
    const user = userString ? JSON.parse(userString) : null;

    useEffect(() => {
        if (!user || user.role !== 'Admin') {
            navigate('/');
            return;
        }
        const fetchAdminData = async () => {
            try {
                const ticketRes = await fetch('http://localhost:5000/api/admin/tickets');
                if (!ticketRes.ok) throw new Error('Failed to load tickets');
                const ticketData = await ticketRes.json();
                console.log('Fetched tickets:', ticketData); // Debugging line
                setTickets(ticketData);
            } catch (err) {
                setError("Could not connect to database.");
            }
        };
        fetchAdminData();
    }, [navigate, user]);

    const getStatusClass = (status) => {
        if (status === 'open') return 'status-open border-open';
        if (status === 'in_progress') return 'status-in_progress border-progress';
        if (status === 'resolved') return 'status-resolved border-resolved';
        return '';
    };

    return (
        <div className="dashboard-wrapper">

            <div className="dashboard-header">
                <div>
                    <h2>Master Ticket Dashboard</h2>
                    <p style={{ margin: '5px 0 0 0', color: '#666' }}>Overview of all campus issues</p>
                </div>
                {/* The Manage Users button is gone from here because it is now in the Navbar! */}
            </div>

            {error && <p style={{ color: '#dc3545', fontWeight: 'bold' }}>{error}</p>}

            {tickets.length === 0 ? (
                <div className="ticket-card" style={{ justifyContent: 'center', padding: '40px' }}>
                    <p style={{ color: '#888', fontSize: '1.1rem' }}>No tickets in the system.</p>
                </div>
            ) : (
                <div>
                    {tickets.map((ticket) => {
                        const statusStyling = getStatusClass(ticket.status);

                        return (
                            <div key={ticket._id} className={`ticket-card ${statusStyling}`}>
                                <div className="ticket-info">
                                    <h4>{ticket.title}</h4>
                                    <p><strong>Requested By:</strong> {ticket.requester_id?.name}</p>
                                    <p className="truncate-reason" title={ticket.description}>
                                        <strong>Reason:</strong> {ticket.description}
                                    </p>
                                    <p><strong>Assigned Tech:</strong> {ticket.technician_id?.name || 'Unassigned'}</p>
                                    <p style={{ marginTop: '10px' }}>
                                        <strong>Status: </strong>
                                        <span className={`status-badge ${statusStyling.split(' ')[0]}`}>
                                            {ticket.status.replace('_', ' ')}
                                        </span>
                                    </p>
                                </div>
                                <div>
                                    <button onClick={() => navigate(`/ticket/${ticket._id}`)} className="btn-sm">
                                        View Workspace
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;