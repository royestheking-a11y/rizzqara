import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
const logo = '/rizqara.png';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { updateSEO } from '../utils/seo';

const SignUpPage: React.FC = () => {
  useEffect(() => {
    updateSEO(
      "Create Account - Join Rizqara",
      "Sign up for a premium Rizqara account and get access to the fastest privacy-focused digital workspace."
    );
  }, []);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName || !lastName || !username || !password || !confirmPassword) {
      setError('Please fill in all fields');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setError('');
    setIsLoading(true);

    setTimeout(() => {
      const authData = {
        isLoggedIn: true,
        isAdmin: false,
        name: `${firstName} ${lastName}`,
        username: `${username}@rizqara.com`
      };
      localStorage.setItem('rizqara_auth', JSON.stringify(authData));
      setIsLoading(false);
      navigate('/mail');
    }, 2500);
  };

  return (
    <div className="auth-page-wrapper">
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="signup-card-container"
      >
        {/* Back to Home Link */}
        <Link 
          to="/" 
          style={{ 
            position: 'absolute', 
            top: '20px', 
            left: '20px', 
            color: '#5f6368', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '6px', 
            textDecoration: 'none',
            fontSize: '14px',
            fontWeight: '500'
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--primary)')}
          onMouseLeave={(e) => (e.currentTarget.style.color = '#5f6368')}
        >
          <ArrowLeft size={16} /> Back
        </Link>

        <div style={{ flex: 1 }}>
          <img src={logo} alt="Rizqara" style={{ height: '100px', marginBottom: '0' }} fetchPriority="high" decoding="async" />
          <h1 style={{ fontSize: '24px', fontWeight: '400', marginBottom: '8px' }}>Create your Rizqara Account</h1>
          <p style={{ marginBottom: '40px', fontSize: '16px' }}>to continue to Rizqara</p>

          {error && (
            <div style={{ color: '#d93025', fontSize: '14px', backgroundColor: '#fce8e6', padding: '10px 12px', borderRadius: '4px', border: '1px solid #fad2cf', marginBottom: '15px' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSignUp}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
              <input 
                type="text" 
                placeholder="First name" 
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                style={{ padding: '12px', border: '1px solid #dadce0', borderRadius: '4px', fontSize: '15px', outline: 'none' }} 
              />
              <input 
                type="text" 
                placeholder="Last name" 
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                style={{ padding: '12px', border: '1px solid #dadce0', borderRadius: '4px', fontSize: '15px', outline: 'none' }} 
              />
            </div>

            <div style={{ marginBottom: '15px' }}>
              <input 
                type="text" 
                placeholder="Username" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={{ width: '100%', padding: '12px', border: '1px solid #dadce0', borderRadius: '4px', fontSize: '15px', outline: 'none', boxSizing: 'border-box' }} 
              />
              <span style={{ fontSize: '12px', color: '#5f6368', display: 'block', marginTop: '4px' }}>You can use letters, numbers & periods</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
              <input 
                type="password" 
                placeholder="Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ padding: '12px', border: '1px solid #dadce0', borderRadius: '4px', fontSize: '15px', outline: 'none' }} 
              />
              <input 
                type="password" 
                placeholder="Confirm" 
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                style={{ padding: '12px', border: '1px solid #dadce0', borderRadius: '4px', fontSize: '15px', outline: 'none' }} 
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '40px' }}>
              <Link to="/signin" style={{ color: 'var(--primary)', fontWeight: '500', fontSize: '14px', textDecoration: 'none' }}>Sign in instead</Link>
              <button 
                type="submit"
                className="primary-button"
              >Next</button>
            </div>
          </form>
        </div>

        <div className="signup-graphic-column">
          <div style={{ width: '244px', height: '244px', borderRadius: '50%', backgroundColor: '#f8f9fa', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
            <div style={{ width: '150px', height: '150px', backgroundColor: 'var(--primary)', opacity: 0.1, borderRadius: '50%' }}></div>
          </div>
          <p style={{ fontSize: '14px', color: '#5f6368' }}>One account. All of Rizqara working for you.</p>
        </div>
      </motion.div>

      {/* High-fidelity full screen loader */}
      <AnimatePresence>
        {isLoading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(8px)',
              zIndex: 10000,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '24px'
            }}
          >
            {/* Spinning Indicator */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
              style={{
                width: '60px',
                height: '60px',
                border: '4px solid #f3f3f3',
                borderTop: '4px solid var(--primary)',
                borderRadius: '50%'
              }}
            />
            <div style={{ textAlign: 'center' }}>
              <h2 style={{ fontSize: '24px', fontWeight: '400', color: '#202124', marginBottom: '8px' }}>Just a moment...</h2>
              <p style={{ fontSize: '16px', color: '#5f6368' }}>Everything is working</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SignUpPage;
