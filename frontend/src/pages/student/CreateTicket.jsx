import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast'; 
import '../../css/CreateTicket.css'; 

const CreateTicket = () => {
    const [categoriesList, setCategoriesList] = useState([]);
    const [prioritiesList, setPrioritiesList] = useState([]);

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [building, setBuilding] = useState('');
    const [room, setRoom] = useState('');
    
    // Both initialized as empty strings so the placeholders display first
    const [category, setCategory] = useState(''); 
    const [priority, setPriority] = useState(''); 
    
    const navigate = useNavigate();

    useEffect(() => {
        const fetchOptions = async () => {
            try {
                const res = await fetch('http://localhost:5000/api/categories');
                if (!res.ok) throw new Error('Failed to fetch dropdown options');
                
                const data = await res.json();
                setCategoriesList(data); 

                // Priorities remain static as defined in your database schema
                const staticPriorities = ['low', 'medium', 'high', 'urgent'];
                setPrioritiesList(staticPriorities);

            } catch (err) {
                console.error(err);
                toast.error("Could not load form categories from the server."); 
            }
        };

        fetchOptions();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const userString = localStorage.getItem('user');
        if (!userString) {
            toast.error("Authentication error. Please log in again.");
            return;
        }
        const currentUser = JSON.parse(userString);

        const ticketData = {
            title,
            description,
            location: {
                building_name: building,
                room_number: room
            },
            category: { name: category },
            priority: priority, 
            requester_id: currentUser._id
        };

        try {
            const response = await fetch('http://localhost:5000/api/tickets', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(ticketData)
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Failed to create ticket.');
            }

            toast.success('Ticket submitted successfully!', { 
                style: { background: '#333', color: '#fff' } 
            });
            navigate('/student');
            
        } catch (err) {
            toast.error(err.message, { style: { background: '#ff4757', color: '#fff' } });
        }
    };

    return (
        <div className="create-ticket-wrapper">
            <div className="create-ticket-card">
                <h2>Submit a New Service Ticket</h2>

                <form onSubmit={handleSubmit}>
                    
                    <div className="form-group">
                        <label className="form-label">Issue Title</label>
                        <input 
                            type="text" 
                            className="form-input" 
                            placeholder="e.g., Broken projector in Lab 3" 
                            value={title} 
                            onChange={(e) => setTitle(e.target.value)} 
                            required 
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Description</label>
                        <textarea 
                            className="form-textarea" 
                            placeholder="Describe the issue in detail..." 
                            value={description} 
                            onChange={(e) => setDescription(e.target.value)} 
                            required 
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">Building Name</label>
                            <input 
                                type="text" 
                                className="form-input" 
                                placeholder="Main Campus" 
                                value={building} 
                                onChange={(e) => setBuilding(e.target.value)} 
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Room (Optional)</label>
                            <input 
                                type="text" 
                                className="form-input" 
                                placeholder="Room 101" 
                                value={room} 
                                onChange={(e) => setRoom(e.target.value)} 
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Category</label>
                        <select 
                            className="form-select" 
                            value={category} 
                            onChange={(e) => setCategory(e.target.value)}
                            required
                        >
                            <option value="" disabled>-- Select a Category --</option>
                            {categoriesList.map((cat) => (
                                <option key={cat._id} value={cat.name}>
                                    {cat.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Priority</label>
                        <select 
                            className="form-select" 
                            value={priority} 
                            onChange={(e) => setPriority(e.target.value)}
                            required
                        >
                            <option value="" disabled>-- Select a Priority --</option>
                            {prioritiesList.map((pri, index) => (
                                <option key={index} value={pri}>
                                    {pri.charAt(0).toUpperCase() + pri.slice(1)}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="button-group">
                        <button type="button" className="btn-cancel" onClick={() => navigate(-1)}>
                            Cancel
                        </button>
                        <button type="submit" className="btn-submit">
                            Submit Ticket
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateTicket;