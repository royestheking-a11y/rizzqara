import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
const logo = '/rizqara.png';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { updateSEO } from '../utils/seo';

const SignInPage: React.FC = () => {
  useEffect(() => {
    updateSEO(
      "Sign In - Access Rizqara Ecosystem",
      "Sign in securely to your Rizqara administrator account to manage your search experience, Rmail, and calendar."
    );
  }, []);

  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleNextStep = () => {
    if (!email.trim()) {
      setError('Enter an email or phone number');
      return;
    }
    setError('');
    setStep(2);
  };

  const handleSignIn = () => {
    const trimmedEmail = email.trim().toLowerCase();
    if ((trimmedEmail === 'rizqara@gmail.com' || trimmedEmail === 'rizqara') && password === 'rizqara878') {
      const authData = {
        isLoggedIn: true,
        isAdmin: true,
        name: 'Aurangzeb Sunny',
        username: 'rizqara@gmail.com'
      };
      localStorage.setItem('rizqara_auth', JSON.stringify(authData));
      navigate('/');
    } else {
      setError('Wrong email or password. Only the main Rizqara Admin can log in.');
    }
  };

  return (
    <div className="auth-page-wrapper">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="signin-card-container"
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

        <img src={logo} alt="Rizqara" style={{ height: '100px', marginBottom: '0' }} fetchPriority="high" decoding="async" />
        <h1 style={{ fontSize: '24px', fontWeight: '400', marginBottom: '8px' }}>Sign in</h1>
        <p style={{ marginBottom: '40px', fontSize: '16px' }}>Use your Rizqara Account</p>

        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {error && (
            <div style={{ color: '#d93025', fontSize: '14px', backgroundColor: '#fce8e6', padding: '10px 12px', borderRadius: '4px', border: '1px solid #fad2cf' }}>
              {error}
            </div>
          )}

          {step === 1 ? (
            <>
              <div style={{ position: 'relative', width: '100%' }}>
                <input 
                  type="text" 
                  placeholder="Email or phone"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError('');
                  }}
                  style={{
                    width: '100%',
                    padding: '13px 15px',
                    fontSize: '16px',
                    border: '1px solid #dadce0',
                    borderRadius: '4px',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                  onFocus={(e) => (e.target.style.borderColor = 'var(--primary)')}
                  onBlur={(e) => (e.target.style.borderColor = '#dadce0')}
                />
              </div>
              <a href="#" style={{ color: 'var(--primary)', fontWeight: '500', fontSize: '14px', textDecoration: 'none' }}>Forgot email?</a>
              <p style={{ fontSize: '14px', color: '#5f6368', lineHeight: '1.4', marginTop: '20px' }}>
                Not your computer? Use Guest mode to sign in privately. <a href="#" style={{ color: 'var(--primary)', fontWeight: '500' }}>Learn more</a>
              </p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '40px' }}>
                <Link to="/signup" style={{ color: 'var(--primary)', fontWeight: '500', fontSize: '14px' }}>Create account</Link>
                <button 
                  onClick={handleNextStep}
                  className="primary-button"
                >Next</button>
              </div>
            </>
          ) : (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px', border: '1px solid #dadce0', borderRadius: '20px', width: 'fit-content' }}>
                <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px' }}>R</div>
                <span style={{ fontSize: '14px' }}>{email}</span>
                <button onClick={() => { setStep(1); setError(''); }} style={{ color: 'var(--primary)', fontSize: '12px', border: 'none', backgroundColor: 'transparent', cursor: 'pointer' }}>▼</button>
              </div>
              <div style={{ position: 'relative', width: '100%', marginTop: '20px' }}>
                <input 
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError('');
                  }}
                  style={{
                    width: '100%',
                    padding: '13px 15px',
                    fontSize: '16px',
                    border: '1px solid #dadce0',
                    borderRadius: '4px',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                  onFocus={(e) => (e.target.style.borderColor = 'var(--primary)')}
                  onBlur={(e) => (e.target.style.borderColor = '#dadce0')}
                />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '10px' }}>
                <input 
                  type="checkbox" 
                  id="show-pass" 
                  checked={showPassword}
                  onChange={(e) => setShowPassword(e.target.checked)}
                />
                <label htmlFor="show-pass" style={{ fontSize: '14px', cursor: 'pointer' }}>Show password</label>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '40px' }}>
                <button onClick={() => { setStep(1); setError(''); }} style={{ color: 'var(--primary)', fontWeight: '500', fontSize: '14px', border: 'none', backgroundColor: 'transparent', cursor: 'pointer' }}>Back</button>
                <button 
                  onClick={handleSignIn}
                  className="primary-button"
                >Next</button>
              </div>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default SignInPage;
