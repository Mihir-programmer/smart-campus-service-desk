import React from 'react';
import { Link } from 'react-router-dom';
import '../css/index.css';

const NotFound = () => {
    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', textAlign: 'center' }}>
            <div style={{ background: '#fff', padding: '50px', borderRadius: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.08)' }}>
                <h1 style={{ fontSize: '6rem', margin: '0', color: '#6b73ff' }}>404</h1>
                <h2 style={{ color: '#1e293b', marginTop: '10px' }}>Page Not Found</h2>
                <p style={{ color: '#64748b', marginBottom: '30px' }}>The page you are looking for doesn't exist or has been moved.</p>
                
                <Link to="/" style={{
                    background: 'linear-gradient(135deg, #6b73ff 0%, #4d56e5 100%)',
                    color: 'white', padding: '12px 25px', borderRadius: '50px', 
                    textDecoration: 'none', fontWeight: 'bold'
                }}>
                    Return Home
                </Link>
            </div>
        </div>
    );
};

export default NotFound;