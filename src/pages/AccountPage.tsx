import React, { useState } from 'react';
import { 
  Home, User, ShieldCheck, Database, 
  CreditCard, Users, Info,
  ChevronRight, Search, HelpCircle,
  Camera, Mail, Phone, Key, Laptop, Smartphone
} from 'lucide-react';
import AppsMenu from '../components/AppsMenu';
import ProfileMenu from '../components/ProfileMenu';
import { useNavigate } from 'react-router-dom';
const logo = '/rizqara.png';
import { updateSEO } from '../utils/seo';
import { motion, AnimatePresence } from 'framer-motion';

const AccountPage: React.FC = () => {
  const navigate = useNavigate();
  const authDataStr = localStorage.getItem('rizqara_auth');
  const auth = authDataStr ? JSON.parse(authDataStr) : null;
  const isLoggedIn = auth?.isLoggedIn === true;
  const isAdmin = auth?.isAdmin === true;

  React.useEffect(() => {
    updateSEO(
      "Rizqara Account - Manage Security & Settings",
      "Control your privacy settings, update passwords, and manage your unified Rizqara Ecosystem Profile."
    );
  }, []);

  React.useEffect(() => {
    if (!isLoggedIn) {
      navigate('/signin', { replace: true });
    }
  }, [isLoggedIn, navigate]);

  const [activeSection, setActiveSection] = useState('Home');
  const [userInfo, setUserInfo] = useState(() => {
    if (isAdmin) {
      return {
        name: 'Aurangzeb Sunny',
        birthday: 'August 7, 2002',
        gender: 'Male',
        email: 'rizqara@gmail.com',
        phone: '+880 1712-345678'
      };
    }
    return {
      name: auth?.name || 'Rizqara User',
      birthday: 'Not specified',
      gender: 'Not specified',
      email: auth?.username || 'user@rizqara.com',
      phone: 'Not specified'
    };
  });
  
  const [historySettings, setHistorySettings] = useState({
    'Web & App Activity': true,
    'Location History': false,
    'YouTube History': true
  });
  
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingField, setEditingField] = useState<{key: string, label: string} | null>(null);
  const [tempValue, setTempValue] = useState('');

  const openEdit = (key: string, label: string, value: string) => {
    setEditingField({ key, label });
    setTempValue(value);
    setIsEditModalOpen(true);
  };

  const saveEdit = () => {
    if (editingField) {
      setUserInfo({ ...userInfo, [editingField.key]: tempValue });
      setIsEditModalOpen(false);
    }
  };

  const sidebarItems = [
    { icon: Home, label: 'Home' },
    { icon: User, label: 'Personal info' },
    { icon: Database, label: 'Data & privacy' },
    { icon: ShieldCheck, label: 'Security' },
    { icon: Users, label: 'People & sharing' },
    { icon: CreditCard, label: 'Payments & subscriptions' },
    { icon: Info, label: 'About' },
  ];

  const renderContent = () => {
    switch (activeSection) {
      case 'Personal info':
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ maxWidth: '840px', margin: '0 auto' }}>
            <h1 style={{ fontSize: '28px', fontWeight: '400', marginBottom: '8px' }}>Personal info</h1>
            <p style={{ color: '#5f6368', marginBottom: '32px' }}>Info about you and your preferences across Rizqara services</p>
            
            <div style={{ border: '1px solid #dadce0', borderRadius: '8px', overflow: 'hidden', marginBottom: '24px' }}>
              <div style={{ padding: '24px', borderBottom: '1px solid #dadce0' }}>
                <h2 style={{ fontSize: '22px', fontWeight: '400' }}>Basic info</h2>
                <p style={{ color: '#5f6368', fontSize: '14px' }}>Some info may be visible to other people using Rizqara services. <a href="#" style={{ color: 'var(--primary)' }}>Learn more</a></p>
              </div>
              
              {[
                { label: 'PHOTO', value: 'A photo helps personalize your account', icon: <Camera size={20} color="#5f6368" /> },
                { label: 'NAME', value: userInfo.name, key: 'name' },
                { label: 'BIRTHDAY', value: userInfo.birthday, key: 'birthday' },
                { label: 'GENDER', value: userInfo.gender, key: 'gender' }
              ].map((item, i) => (
                <div key={i} style={{ padding: '20px 24px', display: 'flex', alignItems: 'center', borderBottom: i === 3 ? 'none' : '1px solid #dadce0', cursor: 'pointer' }}
                     onClick={() => item.key && openEdit(item.key, item.label, item.value)}
                     onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#f8f9fa')}
                     onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                >
                  <div style={{ width: '200px', fontSize: '12px', fontWeight: '700', color: '#5f6368' }}>{item.label}</div>
                  <div style={{ flex: 1, fontSize: '14px' }}>{item.value}</div>
                  {item.icon ? item.icon : <ChevronRight size={20} color="#5f6368" />}
                </div>
              ))}
            </div>

            <div style={{ border: '1px solid #dadce0', borderRadius: '8px', overflow: 'hidden' }}>
              <div style={{ padding: '24px', borderBottom: '1px solid #dadce0' }}>
                <h2 style={{ fontSize: '22px', fontWeight: '400' }}>Contact info</h2>
              </div>
              {[
                { label: 'EMAIL', value: userInfo.email, key: 'email', icon: <Mail size={20} color="#5f6368" /> },
                { label: 'PHONE', value: userInfo.phone, key: 'phone', icon: <Phone size={20} color="#5f6368" /> }
              ].map((item, i) => (
                <div key={i} style={{ padding: '20px 24px', display: 'flex', alignItems: 'center', borderBottom: i === 1 ? 'none' : '1px solid #dadce0', cursor: 'pointer' }}
                     onClick={() => openEdit(item.key, item.label, item.value)}
                     onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#f8f9fa')}
                     onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                >
                  <div style={{ width: '200px', fontSize: '12px', fontWeight: '700', color: '#5f6368' }}>{item.label}</div>
                  <div style={{ flex: 1, fontSize: '14px' }}>{item.value}</div>
                  <ChevronRight size={20} color="#5f6368" />
                </div>
              ))}
            </div>
          </motion.div>
        );

      case 'Security':
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ maxWidth: '840px', margin: '0 auto' }}>
            <h1 style={{ fontSize: '28px', fontWeight: '400', marginBottom: '8px' }}>Security</h1>
            <p style={{ color: '#5f6368', marginBottom: '32px' }}>Settings and recommendations to help you keep your account secure</p>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
              <div style={{ padding: '24px', border: '1px solid #dadce0', borderRadius: '8px' }}>
                <h2 style={{ fontSize: '20px', marginBottom: '12px', fontWeight: '400' }}>Recent security activity</h2>
                <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                  <ShieldCheck size={24} color="#1e8e3e" />
                  <span style={{ fontSize: '14px' }}>New sign-in on Windows</span>
                </div>
                <div style={{ marginTop: '24px', borderTop: '1px solid #dadce0', paddingTop: '16px' }}>
                  <a href="#" style={{ color: 'var(--primary)', fontWeight: '500', fontSize: '14px' }}>Review security activity</a>
                </div>
              </div>

              <div style={{ padding: '24px', border: '1px solid #dadce0', borderRadius: '8px' }}>
                <h2 style={{ fontSize: '20px', marginBottom: '12px', fontWeight: '400' }}>Signing in to Rizqara</h2>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                    <Key size={20} color="#5f6368" />
                    <span style={{ fontSize: '14px' }}>2-Step Verification</span>
                  </div>
                  <span style={{ fontSize: '14px', color: '#1e8e3e', fontWeight: '500' }}>On</span>
                </div>
                <div style={{ marginTop: '24px', borderTop: '1px solid #dadce0', paddingTop: '16px' }}>
                  <a href="#" style={{ color: 'var(--primary)', fontWeight: '500', fontSize: '14px' }}>Manage 2-Step Verification</a>
                </div>
              </div>
            </div>

            <div style={{ padding: '24px', border: '1px solid #dadce0', borderRadius: '8px' }}>
              <h2 style={{ fontSize: '20px', marginBottom: '12px', fontWeight: '400' }}>Your devices</h2>
              <p style={{ color: '#5f6368', fontSize: '14px', marginBottom: '20px' }}>You're currently signed in to your Rizqara Account on these devices</p>
              <div style={{ display: 'flex', gap: '40px' }}>
                <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                  <Laptop size={32} color="#5f6368" />
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: '500' }}>Windows • Dhaka, Bangladesh</div>
                    <div style={{ fontSize: '12px', color: '#1e8e3e' }}>This device</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                  <Smartphone size={32} color="#5f6368" />
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: '500' }}>iPhone • Dhaka, Bangladesh</div>
                    <div style={{ fontSize: '12px', color: '#5f6368' }}>Last active 2 hours ago</div>
                  </div>
                </div>
              </div>
              <div style={{ marginTop: '24px', borderTop: '1px solid #dadce0', paddingTop: '16px' }}>
                <a href="#" style={{ color: 'var(--primary)', fontWeight: '500', fontSize: '14px' }}>Manage all devices</a>
              </div>
            </div>
          </motion.div>
        );

      case 'Data & privacy':
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ maxWidth: '840px', margin: '0 auto' }}>
            <h1 style={{ fontSize: '28px', fontWeight: '400', marginBottom: '8px' }}>Data & privacy</h1>
            <p style={{ color: '#5f6368', marginBottom: '32px' }}>Key settings, data from your activity, and more</p>
            <div style={{ padding: '24px', border: '1px solid #dadce0', borderRadius: '8px', marginBottom: '24px' }}>
              <h2 style={{ fontSize: '20px', marginBottom: '12px' }}>History settings</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {Object.entries(historySettings).map(([name, enabled]) => (
                  <div key={name} 
                    onClick={() => setHistorySettings({...historySettings, [name]: !enabled})}
                    style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #f1f3f4', cursor: 'pointer' }}
                  >
                    <span style={{ fontSize: '14px' }}>{name}</span>
                    <span style={{ fontSize: '14px', color: enabled ? '#1e8e3e' : '#d93025', fontWeight: '500' }}>{enabled ? 'On' : 'Off'}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        );

      case 'People & sharing':
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ maxWidth: '840px', margin: '0 auto' }}>
            <h1 style={{ fontSize: '28px', fontWeight: '400', marginBottom: '8px' }}>People & sharing</h1>
            <p style={{ color: '#5f6368', marginBottom: '32px' }}>Settings and info to help you manage your interactions with others</p>
            <div style={{ padding: '24px', border: '1px solid #dadce0', borderRadius: '8px' }}>
              <h2 style={{ fontSize: '20px', marginBottom: '12px' }}>Contacts</h2>
              <p style={{ fontSize: '14px', color: '#5f6368', marginBottom: '20px' }}>Organize your contacts so you can connect with people across Rizqara services</p>
              <div style={{ borderTop: '1px solid #dadce0', paddingTop: '16px' }}>
                <a href="#" style={{ color: 'var(--primary)', fontWeight: '500', fontSize: '14px' }}>Manage your contacts</a>
              </div>
            </div>
          </motion.div>
        );

      case 'Payments & subscriptions':
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ maxWidth: '840px', margin: '0 auto' }}>
            <h1 style={{ fontSize: '28px', fontWeight: '400', marginBottom: '8px' }}>Payments & subscriptions</h1>
            <p style={{ color: '#5f6368', marginBottom: '32px' }}>Your payment methods, transactions, recurring payments, and reservations</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
              <div style={{ padding: '24px', border: '1px solid #dadce0', borderRadius: '8px' }}>
                <h2 style={{ fontSize: '20px', marginBottom: '12px' }}>Payment methods</h2>
                <CreditCard size={48} color="#5f6368" style={{ marginBottom: '16px' }} />
                <div style={{ borderTop: '1px solid #dadce0', paddingTop: '16px' }}>
                  <a href="#" style={{ color: 'var(--primary)', fontWeight: '500', fontSize: '14px' }}>Manage payment methods</a>
                </div>
              </div>
              <div style={{ padding: '24px', border: '1px solid #dadce0', borderRadius: '8px' }}>
                <h2 style={{ fontSize: '20px', marginBottom: '12px' }}>Subscriptions</h2>
                <div style={{ fontSize: '14px', color: '#5f6368', marginBottom: '20px' }}>You don't have any active subscriptions</div>
                <div style={{ borderTop: '1px solid #dadce0', paddingTop: '16px' }}>
                  <a href="#" style={{ color: 'var(--primary)', fontWeight: '500', fontSize: '14px' }}>Manage subscriptions</a>
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 'About':
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ maxWidth: '840px', margin: '0 auto' }}>
            <h1 style={{ fontSize: '28px', fontWeight: '400', marginBottom: '32px' }}>About</h1>
            <div style={{ border: '1px solid #dadce0', borderRadius: '8px', padding: '24px' }}>
              <img src={logo} alt="Rizqara" style={{ height: '120px', marginBottom: '0' }} fetchPriority="high" decoding="async" />
              <p style={{ fontSize: '16px', lineHeight: '1.6', color: '#3c4043' }}>
                Rizqara is a premium technology ecosystem built to rival the world's leading search and productivity platforms. Our mission is to provide high-fidelity, secure, and beautiful tools that empower users to search, communicate, and organize their lives with elegance.
              </p>
              <div style={{ marginTop: '32px', color: '#5f6368', fontSize: '14px' }}>
                Version 1.0.0 (Build 2026.05.15)
              </div>
            </div>
          </motion.div>
        );

      default: // Home
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ maxWidth: '840px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '48px' }}>
              <div style={{ 
                width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'var(--primary)',
                color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '32px', margin: '0 auto 16px', position: 'relative'
              }}>
                {userInfo.name[0]}
              </div>
              <h1 style={{ fontSize: '28px', marginBottom: '8px', fontWeight: '400' }}>Welcome, {userInfo.name}</h1>
              <p style={{ color: '#5f6368', fontSize: '16px' }}>Manage your info, privacy, and security to make Rizqara work better for you. <a href="#" style={{ color: 'var(--primary)', fontWeight: '500' }}>Learn more</a></p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px' }}>
              {[
                { 
                  title: 'Privacy & personalization', 
                  desc: 'See the data in your Rizqara Account and choose what activity is saved to personalize your Rizqara experience',
                  link: 'Manage your data & privacy',
                  icon: <Database size={48} color="#1a73e8" />,
                  target: 'Data & privacy'
                },
                { 
                  title: 'Security recommendations', 
                  desc: 'Recommended actions found in the Security Checkup',
                  link: 'Protect your account',
                  icon: <ShieldCheck size={48} color="#1e8e3e" />,
                  target: 'Security'
                },
                { 
                  title: 'Privacy Checkup', 
                  desc: 'Take the Privacy Checkup, a step-by-step guide that helps you choose the privacy settings that are right for you',
                  link: 'Take the Privacy Checkup',
                  icon: <ShieldCheck size={48} color="#f9ab00" />,
                  target: 'Security'
                },
                { 
                  title: 'Account storage', 
                  desc: 'Your account storage is shared across Rizqara services, like Mail and Maps',
                  link: 'Manage storage',
                  icon: <Database size={48} color="#6D0000" />,
                  target: 'Data & privacy'
                }
              ].map((card, i) => (
                <div 
                  key={i}
                  onClick={() => setActiveSection(card.target)}
                  style={{ 
                    padding: '24px', border: '1px solid #dadce0', borderRadius: '8px',
                    display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                    cursor: 'pointer', transition: 'box-shadow 0.2s'
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 1px 2px 0 rgba(60,64,67,.3), 0 1px 3px 1px rgba(60,64,67,.15)')}
                  onMouseLeave={(e) => (e.currentTarget.style.boxShadow = 'none')}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '20px' }}>
                    <div>
                      <h2 style={{ fontSize: '20px', marginBottom: '12px', fontWeight: '400' }}>{card.title}</h2>
                      <p style={{ fontSize: '14px', color: '#5f6368', lineHeight: '1.5' }}>{card.desc}</p>
                    </div>
                    <div>{card.icon}</div>
                  </div>
                  <div style={{ marginTop: '24px', borderTop: '1px solid #dadce0', paddingTop: '16px' }}>
                    <span style={{ color: 'var(--primary)', fontSize: '14px', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      {card.link}
                      <ChevronRight size={16} />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        );
    }
  };

  if (!isLoggedIn) {
    return null;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', backgroundColor: 'white' }}>
      {/* Header */}
      <header style={{ 
        display: 'flex', alignItems: 'center', padding: '8px 24px', borderBottom: '1px solid #e0e0e0',
        justifyContent: 'space-between', zIndex: 100, position: 'sticky', top: 0, backgroundColor: 'white'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <img src={logo} alt="Rizqara" style={{ height: '80px' }} fetchPriority="high" decoding="async" />
          <span style={{ fontSize: '22px', color: '#5f6368', marginLeft: '4px' }}>Account</span>
        </div>

        <div style={{ 
          flex: 0.5, display: 'flex', alignItems: 'center', backgroundColor: '#f1f3f4', 
          padding: '0 15px', borderRadius: '8px', height: '48px', maxWidth: '720px'
        }}>
          <Search size={20} color="#5f6368" />
          <input 
            type="text" 
            placeholder="Search Rizqara Account" 
            style={{ flex: 1, border: 'none', backgroundColor: 'transparent', padding: '10px', fontSize: '16px' }} 
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <HelpCircle size={22} color="#5f6368" />
          <AppsMenu />
          <ProfileMenu />
        </div>
      </header>

      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {/* Sidebar */}
        <nav style={{ width: '280px', padding: '12px 0', overflowY: 'auto' }}>
          {sidebarItems.map((item) => (
            <div 
              key={item.label}
              onClick={() => setActiveSection(item.label)}
              style={{
                display: 'flex', alignItems: 'center', gap: '20px', padding: '14px 24px',
                borderRadius: '0 24px 24px 0', backgroundColor: activeSection === item.label ? '#e8f0fe' : 'transparent',
                color: activeSection === item.label ? 'var(--primary)' : '#5f6368', cursor: 'pointer',
                fontWeight: activeSection === item.label ? '500' : '400', fontSize: '14px'
              }}
              onMouseEnter={(e) => activeSection !== item.label && (e.currentTarget.style.backgroundColor = '#f1f3f4')}
              onMouseLeave={(e) => activeSection !== item.label && (e.currentTarget.style.backgroundColor = 'transparent')}
            >
              <item.icon size={20} color={activeSection === item.label ? 'var(--primary)' : '#5f6368'} />
              <span>{item.label}</span>
            </div>
          ))}
        </nav>

        {/* Content Area */}
        <main style={{ flex: 1, overflowY: 'auto', padding: '48px 24px' }}>
          {renderContent()}
        </main>
      </div>

      {/* Edit Modal */}
      <AnimatePresence>
        {isEditModalOpen && (
          <div style={{ 
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
            backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1000 
          }}>
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              style={{ 
                backgroundColor: 'white', padding: '32px', borderRadius: '16px', 
                width: '100%', maxWidth: '400px', boxShadow: '0 24px 38px 3px rgba(0,0,0,0.14)'
              }}
            >
              <h2 style={{ fontSize: '24px', marginBottom: '8px', fontWeight: '400' }}>Edit {editingField?.label}</h2>
              <p style={{ color: '#5f6368', fontSize: '14px', marginBottom: '24px' }}>Update your {editingField?.label.toLowerCase()} for your Rizqara Account.</p>
              
              <input 
                type="text" 
                value={tempValue}
                onChange={(e) => setTempValue(e.target.value)}
                style={{ 
                  width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid #dadce0',
                  fontSize: '16px', marginBottom: '32px', boxSizing: 'border-box'
                }}
                autoFocus
              />
              
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                <button 
                  onClick={() => setIsEditModalOpen(false)}
                  style={{ border: 'none', backgroundColor: 'transparent', padding: '10px 24px', color: '#5f6368', fontWeight: '500', cursor: 'pointer' }}
                >Cancel</button>
                <button 
                  onClick={saveEdit}
                  style={{ backgroundColor: 'var(--primary)', color: 'white', border: 'none', padding: '10px 24px', borderRadius: '24px', fontWeight: '500', cursor: 'pointer' }}
                >Save</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AccountPage;
