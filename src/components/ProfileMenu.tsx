import React, { useState, useEffect, useRef } from 'react';
import { LogOut } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const ProfileMenu: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const authDataStr = localStorage.getItem('rizqara_auth');
  const auth = authDataStr ? JSON.parse(authDataStr) : null;
  const isLoggedIn = auth?.isLoggedIn === true;
  const isAdmin = auth?.isAdmin === true;

  const displayName = auth?.name || 'Rizqara User';
  const displayEmail = auth?.username || 'user@rizqara.com';
  const initial = displayName ? displayName[0].toUpperCase() : 'R';

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSignOut = () => {
    localStorage.removeItem('rizqara_auth');
    setIsOpen(false);
    navigate('/');
    window.location.reload();
  };

  if (!isLoggedIn) {
    return (
      <Link to="/signin" style={{ textDecoration: 'none' }}>
        <button style={{
          backgroundColor: 'var(--primary)',
          color: 'white',
          border: 'none',
          padding: '8px 18px',
          borderRadius: '20px',
          fontSize: '14px',
          fontWeight: '500',
          cursor: 'pointer',
          boxShadow: '0 2px 4px rgba(109, 0, 0, 0.2)',
          transition: 'all 0.2s ease',
          whiteSpace: 'nowrap'
        }}
        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-hover)'}
        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--primary)'}
        >
          Sign in
        </button>
      </Link>
    );
  }

  return (
    <div style={{ position: 'relative' }} ref={menuRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        style={{ 
          width: '34px', 
          height: '34px', 
          borderRadius: '50%', 
          backgroundColor: 'var(--primary)', 
          color: 'white', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          fontSize: '15px',
          fontWeight: 'bold',
          border: isOpen ? '2px solid #5f6368' : 'none',
          cursor: 'pointer',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          padding: 0
        }}
      >
        {initial}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            style={{
              position: 'absolute',
              top: '52px',
              right: 0,
              backgroundColor: 'white',
              borderRadius: '24px',
              boxShadow: '0 2px 10px rgba(0,0,0,0.15), 0 8px 30px rgba(0,0,0,0.1)',
              padding: '24px',
              width: '320px',
              zIndex: 10000,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}
          >
            <div style={{ fontSize: '14px', color: '#5f6368', marginBottom: '16px', fontWeight: '500' }}>
              {displayEmail}
            </div>

            <div style={{ 
              width: '80px', 
              height: '80px', 
              borderRadius: '50%', 
              backgroundColor: 'var(--primary)', 
              color: 'white', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              fontSize: '36px',
              fontWeight: 'bold',
              marginBottom: '16px',
              boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
            }}>
              {initial}
            </div>

            <div style={{ fontSize: '18px', fontWeight: '500', color: '#202124', marginBottom: '4px' }}>
              Hi, {displayName}!
            </div>

            <div style={{ fontSize: '13px', color: '#5f6368', textAlign: 'center', marginBottom: '20px' }}>
              {isAdmin ? 'Ecosystem Administrator' : 'Rizqara Partner Member'}
            </div>

            <Link 
              to="/account" 
              onClick={() => setIsOpen(false)}
              style={{ 
                textDecoration: 'none', 
                border: '1px solid #dadce0',
                borderRadius: '20px',
                padding: '10px 24px',
                fontSize: '14px',
                color: '#3c4043',
                fontWeight: '500',
                marginBottom: '20px',
                width: '80%',
                textAlign: 'center',
                backgroundColor: 'white',
                transition: 'background 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f8f9fa'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
            >
              Manage your Rizqara Account
            </Link>

            <button 
              onClick={handleSignOut}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                width: '100%',
                padding: '12px',
                borderRadius: '12px',
                border: 'none',
                backgroundColor: '#f1f3f4',
                color: '#3c4043',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#d93025';
                e.currentTarget.style.color = 'white';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#f1f3f4';
                e.currentTarget.style.color = '#3c4043';
              }}
            >
              <LogOut size={16} />
              Sign out
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProfileMenu;
