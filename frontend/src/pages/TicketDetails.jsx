import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import '../css/Workspace.css';

const TicketDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [ticket, setTicket] = useState(null);
    const [technicians, setTechnicians] = useState([]);
    const [commentInput, setCommentInput] = useState('');
    const [error, setError] = useState('');

    const userString = localStorage.getItem('user');
    const currentUser = userString ? JSON.parse(userString) : null;

    const formatTime = (dateString) => {
        if (!dateString) return '';
        const options = { 
            month: 'short', 
            day: 'numeric', 
            year: 'numeric', 
            hour: '2-digit', 
            minute: '2-digit' 
        };
        return new Date(dateString).toLocaleDateString('en-US', options);
    };

    const fetchTicket = async () => {
        try {
            const response = await fetch(`http://localhost:5000/api/tickets/${id}`);
            if (!response.ok) throw new Error('Failed to load ticket details');
            const data = await response.json();
            setTicket(data);
        } catch (err) {
            setError("Could not connect to database.");
        }
    };

    const fetchTechnicians = async () => {
        if (currentUser?.role !== 'Admin') return;
        try {
            const res = await fetch('http://localhost:5000/api/admin/users');
            const data = await res.json();
            setTechnicians(data.filter(u => u.role === 'Technician'));
        } catch (err) { console.error(err); }
    };

    useEffect(() => {
        fetchTicket();
        fetchTechnicians();
    }, [id]);

    const handleStatusChange = async (newStatus) => {
        try {
            await fetch(`http://localhost:5000/api/tickets/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus })
            });
            
            setTicket((prevTicket) => ({ ...prevTicket, status: newStatus }));
            toast.success('Ticket status updated!', { style: { background: '#333', color: '#fff' } });
            
        } catch (err) { toast.error(err.message); }
    };

    const handleAssign = async (techId) => {
        try {
            const validTechId = techId === "" ? null : techId;
            
            await fetch(`http://localhost:5000/api/tickets/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ technician_id: validTechId })
            });

            const assignedTech = technicians.find(t => t._id === techId) || null;
            setTicket((prevTicket) => ({ ...prevTicket, technician_id: assignedTech }));
            toast.success('Technician assigned!', { style: { background: '#333', color: '#fff' } });

        } catch (err) { toast.error(err.message); }
    };

    const handleAddComment = async (e) => {
        e.preventDefault();
        if (!commentInput.trim()) return;
        try {
            await fetch(`http://localhost:5000/api/tickets/${id}/comments`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ user_id: currentUser._id, comment: commentInput })
            });
            
            const newComment = {
                user_id: currentUser, 
                comment: commentInput,
                created_at: new Date().toISOString()
            };
            
            setTicket((prevTicket) => ({ 
                ...prevTicket, 
                comments: [...(prevTicket.comments || []), newComment] 
            }));
            
            setCommentInput('');
            toast('Comment posted to workspace!', { icon: '✨', style: { background: '#333', color: '#fff' } });
        } catch (err) { toast.error(err.message); }
    };

    const handleDeleteTicket = async () => {
        if (!window.confirm("WARNING: Permanently delete this ticket?")) return;
        try {
            await fetch(`http://localhost:5000/api/admin/tickets/${id}`, { method: 'DELETE' });
            navigate('/admin');
        } catch (err) { toast.error(err.message); }
    };

    if (error) return <div className="workspace-wrapper"><p style={{ color: 'red' }}>{error}</p></div>;
    if (!ticket) return <div className="workspace-wrapper"><p>Loading workspace...</p></div>;

    return (
        <div className="workspace-wrapper">
            <div className="workspace-header">
                <h2>Ticket #{ticket._id.substring(0, 8).toUpperCase()}</h2>
                <button onClick={() => navigate(-1)} className="btn-back">← Back to Dashboard</button>
            </div>

            <div className="workspace-grid">

                {/* LEFT PANEL: ISSUE DETAILS */}
                <div className="workspace-panel">
                    <h3 style={{ marginBottom: '15px' }}>Issue Details</h3>

                    <div className="info-row full-width">
                        <span className="info-label">Title</span>
                        <span className="info-value" style={{ fontSize: '18px', fontWeight: 'bold' }}>{ticket.title}</span>
                    </div>

                    <div className="info-row full-width">
                        <span className="info-label">Description</span>
                        <span className="info-value" style={{ lineHeight: '1.5' }}>{ticket.description}</span>
                    </div>

                    <div className="ticket-meta-grid">
                        <div className="meta-item">
                            <span className="info-label">Requested By</span>
                            <span className="info-value">{ticket.requester_id?.name || 'Unknown'}</span>
                        </div>

                        <div className="meta-item">
                            <span className="info-label">Reported On</span>
                            <span className="info-value">{formatTime(ticket.created_at)}</span>
                        </div>

                        <div className="meta-item">
                            <span className="info-label">Last Updated</span>
                            <span className="info-value">{formatTime(ticket.updated_at)}</span>
                        </div>

                        <div className="meta-item">
                            <span className="info-label">Location</span>
                            <span className="info-value">
                                {ticket.location?.building_name || 'Unknown'} 
                                {ticket.location?.room_number ? ` — Rm: ${ticket.location.room_number}` : ''}
                            </span>
                        </div>

                        <div className="meta-item">
                            <span className="info-label">Category</span>
                            <span className="info-value">{ticket.category?.name || 'N/A'}</span>
                        </div>

                        <div className="meta-item">
                            <span className="info-label">Priority</span>
                            <span className="info-value" style={{
                                color: ticket.priority === 'urgent' ? '#ff4757' : 
                                       ticket.priority === 'high' ? '#ffa502' : '#333',
                                fontWeight: ticket.priority === 'urgent' || ticket.priority === 'high' ? 'bold' : 'normal'
                            }}>
                                {ticket.priority ? ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1) : 'Medium'}
                            </span>
                        </div>
                    </div>

                    {/* CURRENT STATUS */}
                    <div className="info-row full-width">
                        <span className="info-label">Current Status</span>
                        {currentUser.role === 'Technician' ? (
                            <span style={{
                                padding: '6px 12px',
                                backgroundColor: ticket.status === 'open' ? '#fff3cd' : ticket.status === 'resolved' ? '#d4edda' : '#e0e7ff',
                                color: ticket.status === 'open' ? '#856404' : ticket.status === 'resolved' ? '#155724' : '#4d56e5',
                                borderRadius: '50px',
                                fontWeight: 'bold',
                                fontSize: '12px',
                                textTransform: 'uppercase',
                                display: 'inline-block',
                                alignSelf: 'flex-start'
                            }}>
                                {ticket.status.replace('_', ' ')}
                            </span>
                        ) : (
                            <select
                                value={ticket.status}
                                onChange={(e) => handleStatusChange(e.target.value)}
                                className="select-dropdown"
                            >
                                <option value="open">Open</option>
                                <option value="in_progress">In Progress</option>
                                <option value="resolved">Resolved</option>
                                <option value="closed">Closed</option>
                            </select>
                        )}
                    </div>

                    {/* ADMIN CONTROLS */}
                    {currentUser.role === 'Admin' && (
                        <div style={{ marginTop: '20px', borderTop: '1px solid #eee', paddingTop: '15px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <span className="info-label" style={{ color: '#ff4757' }}>Admin Controls</span>
                            <select
                                value={ticket.technician_id?._id || ''}
                                onChange={(e) => handleAssign(e.target.value)}
                                className="select-dropdown"
                            >
                                <option value="">-- Assign Technician --</option>
                                {technicians.map(tech => (
                                    <option key={tech._id} value={tech._id}>{tech.name}</option>
                                ))}
                            </select>
                            <button onClick={handleDeleteTicket} className="btn-danger">Delete Ticket</button>
                        </div>
                    )}
                </div>

                {/* RIGHT PANEL: CHAT INTERFACE */}
                <div className="workspace-panel" style={{ display: 'flex', flexDirection: 'column' }}>
                    <h3 style={{ marginBottom: '15px' }}>Workspace Chat</h3>
                    <div className="chat-container" style={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                        <div className="chat-history" style={{ flexGrow: 1, overflowY: 'auto' }}>
                            {ticket.comments?.length === 0 ? (
                                <p style={{ textAlign: 'center', color: '#aaa', marginTop: '40px' }}>No comments yet. Start the conversation!</p>
                            ) : (
                                ticket.comments.map((c, index) => {
                                    const isMine = c.user_id?._id === currentUser._id;
                                    return (
                                        <div key={index} className={isMine ? 'message-mine' : 'message-other'}>
                                            <div className="chat-meta">
                                                {isMine ? 'You' : c.user_id?.name} • {formatTime(c.created_at)}
                                            </div>
                                            <div className="chat-bubble">
                                                {c.comment}
                                            </div>
                                        </div>
                                    );
                                })
                            )}
                        </div>

                        <form onSubmit={handleAddComment} className="chat-input-area" style={{ marginTop: 'auto' }}>
                            <input
                                type="text"
                                placeholder="Type an update or question..."
                                value={commentInput}
                                onChange={(e) => setCommentInput(e.target.value)}
                                className="chat-input"
                            />
                            <button type="submit" className="btn-send">Send</button>
                        </form>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default TicketDetails;