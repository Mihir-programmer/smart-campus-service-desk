import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast'; // 🚀 Added import
import '../css/Auth.css';
import logo from '../assets/logo.png'; 

const Login = () => {
    // Toggle State
    const [isLogin, setIsLogin] = useState(true);

    // Form States
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState(''); 
    const [role, setRole] = useState('Student'); 
    
    // 🚀 Removed local error state completely

    const navigate = useNavigate();

    // The Session Auto-Redirect
    useEffect(() => {
        const userString = localStorage.getItem('user');
        if (userString) {
            const user = JSON.parse(userString);
            if (user.role === 'Admin') navigate('/admin');
            else if (user.role === 'Technician') navigate('/technician');
            else navigate('/student');
        }
    }, [navigate]);

    const handleAuth = async (e) => {
        e.preventDefault();

        const url = isLogin
            ? 'http://localhost:5000/api/users/login'
            : 'http://localhost:5000/api/users/register';

        const payload = isLogin
            ? { email, password }
            : { name, email, password, role };

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            const data = await response.json();
            if (!response.ok) throw new Error(data.error || 'Authentication failed.');

            if (isLogin) {
                // Login Success Flow
                localStorage.setItem('user', JSON.stringify(data.user));
                
                // 🚀 Added a smooth welcome notification
                toast.success('Welcome back!', { style: { background: '#333', color: '#fff' } });
                
                if (data.user.role === 'Admin') navigate('/admin');
                else if (data.user.role === 'Technician') navigate('/technician');
                else navigate('/student');
            } else {
                // Registration Success Flow
                // 🚀 Replaced the ugly alert() with a clean toast
                toast.success('Registration successful! Please log in.', { style: { background: '#333', color: '#fff' } });
                setIsLogin(true); 
                setPassword(''); 
            }

        } catch (err) {
            // 🚀 Replaced the red inline text with a smooth error pop-up
            toast.error(err.message, { style: { background: '#ff4757', color: '#fff' } });
        }
    };

    const toggleMode = () => {
        setIsLogin(!isLogin);
    };

    return (
        <div className="auth-wrapper">
            <div className={`auth-card ${!isLogin ? 'register-mode' : ''}`}>

                {/* LEFT SIDE: BLUE PANEL */}
                <div className="auth-sidebar">
                    <div style={{ marginBottom: '30px', display: 'flex', alignItems: 'flex-start' }}>
                        <img 
                            src={logo} 
                            alt="Smart Campus Logo" 
                            style={{ 
                                height: '55px', 
                                objectFit: 'contain', 
                                borderRadius: '12px',
                                filter: 'drop-shadow(0px 4px 10px rgba(0,0,0,0.15))'
                            }} 
                        />
                    </div>

                    <h1 className="fade-in">{isLogin ? 'Hello, Welcome!' : 'Join Us Today!'}</h1>
                    <p className="fade-in">
                        {isLogin
                            ? "Don't have an account? Join our campus desk network and reserve workstations seamlessly."
                            : "Already have an account? Log in to access your dashboard and active tickets."}
                    </p>

                    <button type="button" onClick={toggleMode} className="btn-outline fade-in">
                        {isLogin ? 'Register' : 'Login'}
                    </button>

                    <div className="availability-status">
                        <span className="green-dot"></span>
                        142 Labs & Desks Available Now
                    </div>
                </div>

                {/* RIGHT SIDE: FORM */}
                <div className="auth-form-container fade-in" key={isLogin ? 'login' : 'register'}>
                    <h2>{isLogin ? 'Login' : 'Create Account'}</h2>
                    <p>{isLogin ? 'Access your campus workspace portal' : 'Register for a new campus account'}</p>

                    {/* 🚀 Removed the {error && <p>} block from here */}

                    <form onSubmit={handleAuth}>
                        {!isLogin && (
                            <>
                                <div className="input-group fade-in">
                                    <input type="text" className="pill-input" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} required />
                                </div>
                                <div className="input-group fade-in">
                                    <select className="pill-input" value={role} onChange={(e) => setRole(e.target.value)}>
                                        <option value="Student">Student</option>
                                        <option value="Technician">Technician</option>
                                    </select>
                                </div>
                            </>
                        )}

                        <div className="input-group fade-in">
                            <input type="email" className="pill-input" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} required />
                        </div>

                        <div className="input-group fade-in">
                            <input type="password" className="pill-input" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                        </div>

                        <button type="submit" className="btn-solid fade-in" style={{ marginTop: '25px' }}>
                            {isLogin ? 'Sign In' : 'Sign Up'}
                        </button>
                    </form>
                </div>

            </div>
        </div>
    );
};

export default Login;