import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import '../../css/Dashboard.css';


const StudentDashboard = () => {
  const [tickets, setTickets] = useState([]);
  const [error, setError] = useState('');
  
  const navigate = useNavigate();
  const userString = localStorage.getItem('user');
  const user = userString ? JSON.parse(userString) : null;

  useEffect(() => {
    if (!user || user.role !== 'Student') {
      navigate('/');
      return;
    }
    
    const fetchTickets = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/tickets/student/${user._id}`);
        const data = await response.json();
        if (!response.ok) throw new Error('Failed to load tickets');
        setTickets(data);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchTickets();
  }, [navigate, user]);

  // Helper function to map status to CSS classes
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
          <h2>My Active Tickets</h2>
          <p style={{ margin: '5px 0 0 0', color: '#666' }}>Welcome back, {user?.name}</p>
        </div>
        {/* Assuming you have a Create Ticket route, this button looks great here */}
        <Link to="/create-ticket" className="btn-sm" style={{ backgroundColor: '#00ff88', color: '#111' }}>
          + New Ticket
        </Link>
      </div>

      {error && <p style={{ color: '#dc3545', fontWeight: 'bold' }}>{error}</p>}

      {tickets.length === 0 ? (
        <div className="ticket-card" style={{ justifyContent: 'center', padding: '40px' }}>
          <p style={{ color: '#888', fontSize: '1.1rem' }}>You have no active tickets. Everything is working perfectly!</p>
        </div>
      ) : (
        <div>
          {tickets.map((ticket) => {
            const statusStyling = getStatusClass(ticket.status);
            
            return (
              <div key={ticket._id} className={`ticket-card ${statusStyling}`}>
                
                <div className="ticket-info">
                  <h4>{ticket.title}</h4>
                 <p className="truncate-reason" title={ticket.description}>
  <strong>Reason:</strong> {ticket.description}
</p>
                  <p>
                    <strong>Status: </strong> 
                    <span className={`status-badge ${statusStyling.split(' ')[0]}`}>
                      {ticket.status.replace('_', ' ')}
                    </span>
                  </p>
                  <p style={{ marginTop: '10px', fontSize: '0.85rem' }}>
                    <strong>Assigned Tech:</strong> {ticket.technician_id?.name || 'Waiting for assignment'}
                  </p>
                </div>
                
                <div>
                  <button 
                    onClick={() => navigate(`/ticket/${ticket._id}`)}
                    className="btn-sm"
                  >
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

export default StudentDashboard;