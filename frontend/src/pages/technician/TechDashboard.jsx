import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../css/Dashboard.css'; // Importing the premium design

const TechDashboard = () => {
    const [tickets, setTickets] = useState([]);
    const [error, setError] = useState('');

    const navigate = useNavigate();
    const userString = localStorage.getItem('user');
    const user = userString ? JSON.parse(userString) : null;

    useEffect(() => {
        if (!user || user.role !== 'Technician') {
            navigate('/');
            return;
        }
        const fetchMyTickets = async () => {
            try {
                const response = await fetch(`http://localhost:5000/api/tickets/technician/${user._id}`);
                const data = await response.json();
                if (!response.ok) throw new Error('Failed to load tickets');
                setTickets(data);
            } catch (err) {
                setError(err.message);
            }
        };
        fetchMyTickets();
    }, [navigate, user]);

    const getStatusClass = (status) => {
        if (status === 'open') return 'status-open border-open';
        if (status === 'in_progress') return 'status-in_progress border-progress';
        if (status === 'resolved') return 'status-resolved border-resolved';
        return '';
    };

    // FIX: We filter the tickets BEFORE checking if the list is empty.
    // This ensures that if all your assigned tickets are resolved, you get the empty state!
    const activeTickets = tickets.filter(ticket => ticket.status !== 'resolved' && ticket.status !== 'closed');

    return (
        <div className="dashboard-wrapper">

            <div className="dashboard-header">
                <div>
                    <h2>My Assigned Tasks</h2>
                    <p style={{ margin: '5px 0 0 0', color: '#666' }}>Technician: {user?.name}</p>
                </div>
            </div>

            {error && <p style={{ color: '#dc3545', fontWeight: 'bold' }}>{error}</p>}

            {/* Now we check activeTickets.length instead of tickets.length */}
            {activeTickets.length === 0 ? (
                <div style={{
                    textAlign: 'center',
                    padding: '80px 20px',
                    color: '#6c757d',
                    backgroundColor: '#f8f9fa',
                    borderRadius: '12px',
                    border: '2px dashed #dee2e6',
                    marginTop: '20px'
                }}>
                    <h3 style={{ marginBottom: '10px', fontSize: '24px', color: '#495057' }}>🎉 You're all caught up!</h3>
                    <p style={{ fontSize: '16px' }}>There are no pending tasks assigned to you right now.</p>
                </div>
            ) : (
                <div>
                    {activeTickets.map((ticket) => {
                        const statusStyling = getStatusClass(ticket.status);

                        return (
                            <div key={ticket._id} className={`ticket-card ${statusStyling}`}>
                                <div className="ticket-info">
                                    <h4>{ticket.title}</h4>
                                    <p><strong>Requested By:</strong> {ticket.requester_id?.name}</p>
                                    <p className="truncate-reason" title={ticket.description}>
                                        <strong>Reason:</strong> {ticket.description}
                                    </p>
                                    <p style={{ marginTop: '10px' }}>
                                        <strong>Status: </strong>
                                        <span className={`status-badge ${statusStyling.split(' ')[0]}`}>
                                            {ticket.status.replace('_', ' ')}
                                        </span>
                                    </p>
                                </div>
                                <div>
                                    <button onClick={() => navigate(`/ticket/${ticket._id}`)} className="btn-sm">
                                        Open Workspace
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

export default TechDashboard;