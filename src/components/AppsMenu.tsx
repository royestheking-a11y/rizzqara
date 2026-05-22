import React, { useState, useEffect, useRef } from 'react';
import { LayoutGrid, Mail, Calendar, Map, MessageSquare, User, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const apps = [
  { name: 'Account', icon: User, path: '/account', color: '#6D0000' },
  { name: 'Search', icon: Search, path: '/', color: '#6D0000' },
  { name: 'Maps', icon: Map, path: '/maps', color: '#6D0000' },
  { name: 'Rmail', icon: Mail, path: '/mail', color: '#6D0000' },
  { name: 'Chat', icon: MessageSquare, path: '/chat', color: '#6D0000' },
  { name: 'Calendar', icon: Calendar, path: '/calendar', color: '#6D0000' },
];

const AppsMenu: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div style={{ position: 'relative' }} ref={menuRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        style={{ 
          padding: '8px', 
          borderRadius: '50%', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          backgroundColor: isOpen ? '#f1f3f4' : 'transparent',
          transition: 'background 0.2s'
        }}
        onMouseEnter={(e) => !isOpen && (e.currentTarget.style.backgroundColor = 'rgba(60,64,67,0.08)')}
        onMouseLeave={(e) => !isOpen && (e.currentTarget.style.backgroundColor = 'transparent')}
      >
        <LayoutGrid size={24} color="#5f6368" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            style={{
              position: 'absolute',
              top: '52px',
              right: 0,
              backgroundColor: '#f8f9fa',
              borderRadius: '28px',
              boxShadow: '0 1px 3px 0 rgba(60,64,67,0.30), 0 4px 8px 3px rgba(60,64,67,0.15)',
              padding: '16px',
              width: '320px',
              zIndex: 1000,
              maxHeight: '450px',
              overflowY: 'auto'
            }}
          >
            <div style={{ 
              backgroundColor: 'white', 
              borderRadius: '16px', 
              padding: '16px',
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '12px'
            }}>
              {apps.map((app) => (
                <Link
                  key={app.name}
                  to={app.path}
                  onClick={() => setIsOpen(false)}
                  className="apps-menu-item"
                  style={{ textDecoration: 'none' }}
                >
                  <app.icon size={32} color={app.color} />
                  <span style={{ fontSize: '12px', color: '#202124', marginTop: '4px' }}>{app.name}</span>
                </Link>
              ))}
            </div>

            <div style={{ marginTop: '16px', textAlign: 'center' }}>
              <button style={{ 
                border: '1px solid #dadce0', 
                borderRadius: '20px', 
                padding: '10px 24px', 
                fontSize: '14px', 
                color: 'var(--primary)',
                fontWeight: '500',
                backgroundColor: 'white'
              }}>
                More from Rizqara
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AppsMenu;
