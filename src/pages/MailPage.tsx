import React, { useState } from 'react';
import { 
  Menu, Search, Settings, HelpCircle, 
  Inbox, Star, Clock, Send, File, 
  ChevronDown, Plus, MoreVertical, Square, RefreshCcw,
  Archive, Trash, Mail as MailIcon, Clock4, X,
  Calendar as CalendarIcon, Lightbulb, CheckSquare, User,
  ChevronLeft, ChevronRight, Paperclip
} from 'lucide-react';
import AppsMenu from '../components/AppsMenu';
import ProfileMenu from '../components/ProfileMenu';
import { useNavigate } from 'react-router-dom';
const logo = '/rizqara.png';
import { updateSEO } from '../utils/seo';
import { motion, AnimatePresence } from 'framer-motion';

interface Email {
  id: number;
  sender: string;
  subject: string;
  snippet: string;
  body: string;
  time: string;
  unread: boolean;
  folder: string;
  category: string;
  starred: boolean;
}

const MailPage: React.FC = () => {
  const navigate = useNavigate();
  const authDataStr = localStorage.getItem('rizqara_auth');
  const auth = authDataStr ? JSON.parse(authDataStr) : null;
  const isLoggedIn = auth?.isLoggedIn === true;
  const isAdmin = auth?.isAdmin === true;

  React.useEffect(() => {
    updateSEO(
      "Rmail - Premium Secure Email by Rizqara",
      "Access your secure Rmail inbox. Fast, encrypted, and ad-free email workspace designed by Rizqara."
    );
  }, []);

  React.useEffect(() => {
    if (!isLoggedIn) {
      navigate('/signin', { replace: true });
    }
  }, [isLoggedIn, navigate]);

  const [hoveredEmail, setHoveredEmail] = useState<number | null>(null);
  const [activeSideTool, setActiveSideTool] = useState<string | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const sideTools = [
    { id: 'calendar', icon: CalendarIcon, color: 'var(--primary)', label: 'Calendar' },
    { id: 'notes', icon: Lightbulb, color: '#f9ab00', label: 'Keep' },
    { id: 'tasks', icon: CheckSquare, color: '#1a73e8', label: 'Tasks' },
    { id: 'contacts', icon: User, color: '#1a73e8', label: 'Contacts' },
  ];
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [selectedEmail, setSelectedEmail] = useState<any>(null);
  const [activeFolder, setActiveFolder] = useState('Inbox');
  const [activeCategory, setActiveCategory] = useState('Primary');
  const [searchQuery, setSearchQuery] = useState('');

  // Compose dynamic states
  const [composeTo, setComposeTo] = useState('');
  const [composeSubject, setComposeSubject] = useState('');
  const [composeBody, setComposeBody] = useState('');

  const categories = [
    { name: 'Primary', icon: MailIcon, color: 'var(--primary)' },
    { name: 'Promotions', icon: Star, color: '#1a73e8' },
    { name: 'Social', icon: User, color: '#1e8e3e' },
  ];

  const [emails, setEmails] = useState<Email[]>(() => {
    const cached = localStorage.getItem('rizqara_emails');
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch (err) {
        console.error('Error loading cached emails:', err);
      }
    }
    if (isAdmin) {
      return [
        { id: 1, sender: 'Rizqara Support', subject: 'Welcome to your new account', snippet: 'Hi Rizqara user, thank you for joining our community...', body: 'Welcome to Rizqara! We are excited to have you on board. Explore our premium tools and stay productive.', time: '10:30 AM', unread: true, folder: 'Inbox', category: 'Primary', starred: false },
        { id: 2, sender: 'GitHub', subject: '[GitHub] Your password was reset', snippet: 'The password for your GitHub account was recently reset...', body: 'The password for your GitHub account @rizqara was recently reset. If this was not you, please contact support.', time: 'May 14', unread: false, folder: 'Inbox', category: 'Social', starred: true },
        { id: 3, sender: 'LinkedIn', subject: 'New job opportunities', snippet: 'See jobs that match your skills...', body: 'Based on your profile, we found 5 new jobs that match your skills in Software Engineering.', time: 'May 13', unread: false, folder: 'Inbox', category: 'Social', starred: false },
        { id: 4, sender: 'Amazon', subject: 'Your order has shipped', snippet: 'Your order #123-456789-0 is on its way...', body: 'Good news! Your order #123-456789-0 has been shipped and is on its way to your address.', time: 'May 12', unread: true, folder: 'Inbox', category: 'Promotions', starred: false },
        { id: 5, sender: 'Netflix', subject: 'New on Netflix this week', snippet: 'Watch the latest movies and TV shows...', body: 'Check out the latest additions to Netflix this week, including original series and blockbusters.', time: 'May 11', unread: false, folder: 'Inbox', category: 'Promotions', starred: false },
        { id: 6, sender: 'Antigravity AI', subject: 'New feature alert: Code Analysis', snippet: 'We just released a powerful new code analysis tool...', body: 'Antigravity now supports deep code analysis. Scan your repo for performance bottlenecks and security risks.', time: 'May 10', unread: false, folder: 'Sent', category: 'Primary', starred: true },
      ];
    }
    return [];
  });

  // Sync emails array to localStorage
  React.useEffect(() => {
    localStorage.setItem('rizqara_emails', JSON.stringify(emails));
  }, [emails]);

  const filteredEmails = emails.filter((email: Email) => {
    const matchesSearch = email.sender.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          email.subject.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFolder = email.folder === activeFolder || (activeFolder === 'Starred' && email.starred);
    const matchesCategory = activeFolder === 'Inbox' ? email.category === activeCategory : true;
    return matchesSearch && matchesFolder && matchesCategory;
  });

  const toggleStar = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    setEmails(emails.map((email: Email) => email.id === id ? { ...email, starred: !email.starred } : email));
  };

  const deleteEmail = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    setEmails(emails.filter((email: Email) => email.id !== id));
    if (selectedEmail?.id === id) {
      setSelectedEmail(null);
    }
  };

  const handleSendEmail = () => {
    if (!composeTo.trim() || !composeSubject.trim() || !composeBody.trim()) {
      alert("Please fill in all fields before sending.");
      return;
    }
    const newEmail: Email = {
      id: emails.length > 0 ? Math.max(...emails.map((e: Email) => e.id)) + 1 : 1,
      sender: composeTo.trim(),
      subject: composeSubject.trim(),
      snippet: composeBody.substring(0, 50) + (composeBody.length > 50 ? '...' : ''),
      body: composeBody.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      unread: false,
      folder: 'Sent',
      category: 'Primary',
      starred: false
    };
    setEmails([newEmail, ...emails]);
    setComposeTo('');
    setComposeSubject('');
    setComposeBody('');
    setIsComposeOpen(false);
  };

  if (!isLoggedIn) {
    return null;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', backgroundColor: '#f6f8fc' }}>
      {/* Header */}
      <header style={{ 
        display: 'flex', 
        alignItems: 'center', 
        padding: '8px 16px', 
        backgroundColor: '#f6f8fc',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button style={{ padding: '10px', borderRadius: '50%' }} className="icon-button"><Menu size={20} color="#5f6368" /></button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginLeft: '8px' }}>
            <img src={logo} alt="Rmail" style={{ height: '36px', width: '36px', objectFit: 'contain' }} fetchPriority="high" decoding="async" />
            <span style={{ fontSize: '22px', fontWeight: '500', color: '#5f6368', letterSpacing: '-0.5px', fontFamily: '"Product Sans", Roboto, sans-serif' }}>
              <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>R</span>mail
            </span>
          </div>
        </div>

        <div style={{ 
          flex: 0.6, 
          display: 'flex', 
          alignItems: 'center', 
          backgroundColor: '#eaf1fb', 
          padding: '0 15px',
          borderRadius: '24px',
          height: '48px',
          transition: 'background 0.2s, box-shadow 0.2s',
          cursor: 'text'
        }}
        onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'white'; e.currentTarget.style.boxShadow = '0 1px 1px rgba(0,0,0,0.24)'; }}
        onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#eaf1fb'; e.currentTarget.style.boxShadow = 'none'; }}
        >
          <Search size={20} color="#5f6368" />
          <input 
            type="text" 
            placeholder="Search mail" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ flex: 1, border: 'none', backgroundColor: 'transparent', padding: '10px', fontSize: '16px' }} 
          />
          <button style={{ padding: '10px' }}><Settings size={20} color="#5f6368" /></button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button className="icon-button" onClick={() => alert("Help Center coming soon!")}><HelpCircle size={22} color="#5f6368" /></button>
          <button className="icon-button" onClick={() => setIsSettingsOpen(true)}><Settings size={22} color="#5f6368" /></button>
          <AppsMenu />
          <ProfileMenu />
        </div>
      </header>

      {/* Main Body */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {/* Sidebar */}
        <aside style={{ width: '256px', padding: '8px', display: 'flex', flexDirection: 'column' }}>
          <button 
            onClick={() => setIsComposeOpen(true)}
            style={{ 
              display: 'flex', alignItems: 'center', gap: '12px', padding: '16px 24px', 
              backgroundColor: '#c2e7ff', borderRadius: '16px', width: 'fit-content',
              marginBottom: '16px', boxShadow: '0 1px 3px 0 rgba(60,64,67,0.30)',
              transition: 'box-shadow 0.2s'
            }}
            onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 4px 8px 3px rgba(60,64,67,0.15)')}
            onMouseLeave={(e) => (e.currentTarget.style.boxShadow = '0 1px 3px 0 rgba(60,64,67,0.30)')}
          >
            <Plus size={24} color="#001d35" />
            <span style={{ fontWeight: '500', color: '#001d35', fontSize: '14px' }}>Compose</span>
          </button>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            {[
              { icon: Inbox, label: 'Inbox', count: 12 },
              { icon: Star, label: 'Starred' },
              { icon: Clock, label: 'Snoozed' },
              { icon: Send, label: 'Sent' },
              { icon: File, label: 'Drafts', count: 2 },
              { icon: ChevronDown, label: 'More' },
            ].map((item) => (
              <div 
                key={item.label}
                onClick={() => {
                  setActiveFolder(item.label);
                  setSelectedEmail(null);
                }}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '0 24px 0 12px', height: '32px', borderRadius: '0 16px 16px 0',
                  backgroundColor: activeFolder === item.label ? '#d3e3fd' : 'transparent',
                  color: activeFolder === item.label ? '#001d35' : '#444746',
                  cursor: 'pointer', fontWeight: activeFolder === item.label ? '700' : '400', fontSize: '14px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <item.icon size={20} color={activeFolder === item.label ? '#001d35' : '#444746'} />
                  <span>{item.label}</span>
                </div>
                {item.count && <span style={{ fontSize: '12px' }}>{item.count}</span>}
              </div>
            ))}
          </div>
        </aside>

        {/* Content Area */}
        <main style={{ 
          flex: 1, backgroundColor: 'white', margin: '0 0 16px 0', borderRadius: '16px',
          display: 'flex', flexDirection: 'column', overflow: 'hidden'
        }}>
          {selectedEmail ? (
            <div style={{ flex: 1, padding: '20px 40px', overflowY: 'auto' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '30px' }}>
                <button onClick={() => setSelectedEmail(null)} className="icon-button"><ChevronLeft size={20} /></button>
                <h2 style={{ fontSize: '22px', fontWeight: '400' }}>{selectedEmail.subject}</h2>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '30px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {selectedEmail.sender[0]}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontWeight: '700' }}>{selectedEmail.sender}</span>
                    <span style={{ fontSize: '12px', color: '#5f6368' }}>{selectedEmail.time}</span>
                  </div>
                  <div style={{ fontSize: '12px', color: '#5f6368' }}>to me</div>
                </div>
              </div>
              <p style={{ lineHeight: '1.6', fontSize: '15px', color: '#3c4043' }}>{selectedEmail.body}</p>
            </div>
          ) : (
            <>
              {/* Toolbar */}
              <div style={{ 
                padding: '8px 16px', display: 'flex', alignItems: 'center', 
                justifyContent: 'space-between', borderBottom: '1px solid #f1f3f4'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <div className="icon-button"><Square size={18} color="#5f6368" /></div>
                  <div className="icon-button" onClick={() => window.location.reload()}><RefreshCcw size={18} color="#5f6368" /></div>
                  <div className="icon-button"><MoreVertical size={18} color="#5f6368" /></div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#5f6368', fontSize: '12px' }}>
                  <span>1-{filteredEmails.length} of {filteredEmails.length}</span>
                  <div className="icon-button"><ChevronLeft size={18} /></div>
                  <div className="icon-button"><ChevronRight size={18} /></div>
                </div>
              </div>

              {/* Categories Tabs */}
              {activeFolder === 'Inbox' && (
                <div style={{ display: 'flex', borderBottom: '1px solid #f1f3f4' }}>
                  {categories.map((cat) => (
                    <div 
                      key={cat.name}
                      onClick={() => setActiveCategory(cat.name)}
                      style={{
                        padding: '12px 16px', width: '250px', display: 'flex', alignItems: 'center', gap: '15px',
                        color: activeCategory === cat.name ? cat.color : '#5f6368', borderBottom: activeCategory === cat.name ? `3px solid ${cat.color}` : 'none',
                        cursor: 'pointer', transition: 'background 0.2s'
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#f1f3f4')}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                    >
                      <cat.icon size={18} color={activeCategory === cat.name ? cat.color : '#5f6368'} />
                      <span style={{ fontSize: '14px', fontWeight: '500' }}>{cat.name}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Email List */}
              <div style={{ flex: 1, overflowY: 'auto' }}>
                {filteredEmails.length > 0 ? filteredEmails.map((email: Email) => (
                  <div 
                    key={email.id}
                    onMouseEnter={() => setHoveredEmail(email.id)}
                    onMouseLeave={() => setHoveredEmail(null)}
                    onClick={() => setSelectedEmail(email)}
                    style={{
                      display: 'flex', alignItems: 'center', padding: '0 16px', height: '40px',
                      borderBottom: '1px solid #f1f3f4', cursor: 'pointer', fontSize: '14px',
                      backgroundColor: email.unread ? '#f2f6fc' : 'white',
                      position: 'relative',
                      borderLeft: email.unread ? '3px solid var(--primary)' : 'none'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px', width: '100px' }}>
                      <Square size={18} color="#dadce0" />
                      <Star 
                        size={18} 
                        color={email.starred ? '#f4b400' : '#dadce0'} 
                        fill={email.starred ? '#f4b400' : 'none'}
                        onClick={(e) => toggleStar(e, email.id)}
                      />
                    </div>
                    <div style={{ width: '180px', fontWeight: email.unread ? '700' : '400', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {email.sender}
                    </div>
                    <div style={{ flex: 1, display: 'flex', gap: '10px', overflow: 'hidden' }}>
                      <span style={{ fontWeight: email.unread ? '700' : '400' }}>{email.subject}</span>
                      <span style={{ color: '#5f6368' }}>- {email.snippet}</span>
                    </div>

                    <div style={{ width: '120px', display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
                      {hoveredEmail === email.id ? (
                        <div style={{ display: 'flex', gap: '15px', backgroundColor: email.unread ? '#f2f6fc' : 'white', paddingLeft: '10px' }}>
                          <Archive size={18} color="#5f6368" onClick={(e) => deleteEmail(e, email.id)} style={{ cursor: 'pointer' }} />
                          <Trash size={18} color="#5f6368" onClick={(e) => deleteEmail(e, email.id)} style={{ cursor: 'pointer' }} />
                          <MailIcon size={18} color="#5f6368" style={{ cursor: 'pointer' }} />
                          <Clock4 size={18} color="#5f6368" style={{ cursor: 'pointer' }} />
                        </div>
                      ) : (
                        <span style={{ color: '#5f6368', fontWeight: email.unread ? '700' : '400' }}>{email.time}</span>
                      )}
                    </div>
                  </div>
                )) : (
                  <div style={{ textAlign: 'center', padding: '100px 0', color: '#70757a' }}>
                    <Inbox size={64} style={{ opacity: 0.1, marginBottom: '20px' }} />
                    <p>No emails in {activeFolder}</p>
                  </div>
                )}
              </div>
            </>
          )}
        </main>

        {/* Right Sidebar Tools Panel */}
        <AnimatePresence>
          {activeSideTool && (
            <motion.aside
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 300, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              style={{
                backgroundColor: 'white',
                borderLeft: '1px solid #f1f3f4',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden'
              }}
            >
              <div style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f1f3f4' }}>
                <span style={{ fontWeight: '500', textTransform: 'capitalize' }}>{activeSideTool}</span>
                <button onClick={() => setActiveSideTool(null)} className="icon-button"><X size={20} /></button>
              </div>
              <div style={{ padding: '20px', flex: 1, overflowY: 'auto' }}>
                {activeSideTool === 'calendar' && (
                  <div>
                    <h3 style={{ fontSize: '14px', color: '#5f6368', marginBottom: '15px' }}>Upcoming Events</h3>
                    <div style={{ padding: '10px', backgroundColor: '#f1f3f4', borderRadius: '8px', marginBottom: '10px' }}>
                      <div style={{ fontWeight: '500', fontSize: '14px' }}>Team Standup</div>
                      <div style={{ fontSize: '12px', color: '#5f6368' }}>10:00 AM - 10:30 AM</div>
                    </div>
                    <div style={{ padding: '10px', backgroundColor: '#f1f3f4', borderRadius: '8px' }}>
                      <div style={{ fontWeight: '500', fontSize: '14px' }}>Product Launch</div>
                      <div style={{ fontSize: '12px', color: '#5f6368' }}>2:00 PM - 3:00 PM</div>
                    </div>
                  </div>
                )}
                {activeSideTool === 'notes' && (
                  <div>
                    <button style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #dadce0', textAlign: 'left', color: '#5f6368', marginBottom: '20px' }}>Take a note...</button>
                    <div style={{ padding: '10px', border: '1px solid #dadce0', borderRadius: '8px', marginBottom: '10px' }}>
                      <div style={{ fontWeight: '500', fontSize: '14px' }}>Project Ideas</div>
                      <div style={{ fontSize: '12px', color: '#5f6368' }}>Build a better search engine...</div>
                    </div>
                  </div>
                )}
                {activeSideTool === 'tasks' && (
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
                      <Plus size={18} color="var(--primary)" />
                      <span style={{ color: 'var(--primary)', fontWeight: '500' }}>Add a task</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 0' }}>
                      <Square size={18} color="#dadce0" />
                      <span style={{ fontSize: '14px' }}>Review pull requests</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 0' }}>
                      <Square size={18} color="#dadce0" />
                      <span style={{ fontSize: '14px' }}>Update logo assets</span>
                    </div>
                  </div>
                )}
                {activeSideTool === 'contacts' && (
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px', padding: '10px 0' }}>
                      <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#1a73e8', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>S</div>
                      <div style={{ fontSize: '14px' }}>Support Team</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px', padding: '10px 0' }}>
                      <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#1e8e3e', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>A</div>
                      <div style={{ fontSize: '14px' }}>Admin User</div>
                    </div>
                  </div>
                )}
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Right Sidebar Icons */}
        <aside style={{ width: '56px', borderLeft: '1px solid #f1f3f4', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '15px 0', gap: '25px', backgroundColor: 'white' }}>
          {sideTools.map(tool => (
            <div 
              key={tool.id} 
              onClick={() => setActiveSideTool(activeSideTool === tool.id ? null : tool.id)}
              style={{ 
                cursor: 'pointer', 
                padding: '8px', 
                borderRadius: '50%',
                backgroundColor: activeSideTool === tool.id ? '#eaf1fb' : 'transparent'
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#f1f3f4')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = activeSideTool === tool.id ? '#eaf1fb' : 'transparent')}
            >
              <tool.icon size={20} color={tool.color} />
            </div>
          ))}
          <div style={{ height: '1px', width: '20px', backgroundColor: '#dadce0', margin: '10px 0' }}></div>
          <Plus size={20} color="#5f6368" style={{ cursor: 'pointer' }} />
        </aside>
      </div>

      {/* Settings Modal */}
      <AnimatePresence>
        {isSettingsOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 3000,
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              style={{ width: '600px', backgroundColor: 'white', borderRadius: '8px', overflow: 'hidden' }}
            >
              <div style={{ padding: '20px', borderBottom: '1px solid #dadce0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '18px', fontWeight: '500' }}>Settings</span>
                <button onClick={() => setIsSettingsOpen(false)} className="icon-button"><X size={20} /></button>
              </div>
              <div style={{ padding: '20px' }}>
                <div style={{ marginBottom: '20px' }}>
                  <h4 style={{ marginBottom: '10px' }}>Language</h4>
                  <select style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #dadce0' }}>
                    <option>English (US)</option>
                    <option>Bengali</option>
                    <option>Hindi</option>
                  </select>
                </div>
                <div style={{ marginBottom: '20px' }}>
                  <h4 style={{ marginBottom: '10px' }}>Density</h4>
                  <div style={{ display: 'flex', gap: '20px' }}>
                    <label><input type="radio" name="density" defaultChecked /> Default</label>
                    <label><input type="radio" name="density" /> Comfortable</label>
                    <label><input type="radio" name="density" /> Compact</label>
                  </div>
                </div>
                <button 
                  className="primary-button" 
                  style={{ width: '100%', padding: '12px' }}
                  onClick={() => setIsSettingsOpen(false)}
                >Save Changes</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compose Modal */}
      <AnimatePresence>
        {isComposeOpen && (
          <motion.div 
            initial={{ y: 500 }}
            animate={{ y: 0 }}
            exit={{ y: 500 }}
            style={{
              position: 'fixed', bottom: 0, right: '80px', width: '510px', height: '450px',
              backgroundColor: 'white', borderRadius: '10px 10px 0 0',
              boxShadow: '0 8px 10px 1px rgba(0,0,0,0.14), 0 3px 14px 2px rgba(0,0,0,0.12), 0 5px 5px -3px rgba(0,0,0,0.2)',
              display: 'flex', flexDirection: 'column', zIndex: 2000
            }}
          >
            <div style={{ padding: '10px 15px', backgroundColor: '#f2f6fc', borderRadius: '10px 10px 0 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '14px', fontWeight: '500' }}>New Message</span>
              <div style={{ display: 'flex', gap: '15px' }}>
                <span onClick={() => setIsComposeOpen(false)} style={{ cursor: 'pointer' }}>_</span>
                <span onClick={() => setIsComposeOpen(false)} style={{ cursor: 'pointer' }}>✖</span>
              </div>
            </div>
            <div style={{ flex: 1, padding: '0 15px', display: 'flex', flexDirection: 'column' }}>
              <input 
                type="text" 
                placeholder="Recipients" 
                value={composeTo}
                onChange={(e) => setComposeTo(e.target.value)}
                style={{ padding: '10px 0', border: 'none', borderBottom: '1px solid #f1f3f4', fontSize: '14px' }} 
              />
              <input 
                type="text" 
                placeholder="Subject" 
                value={composeSubject}
                onChange={(e) => setComposeSubject(e.target.value)}
                style={{ padding: '10px 0', border: 'none', borderBottom: '1px solid #f1f3f4', fontSize: '14px' }} 
              />
              <textarea 
                placeholder="Write your email here..."
                value={composeBody}
                onChange={(e) => setComposeBody(e.target.value)}
                style={{ flex: 1, border: 'none', padding: '10px 0', fontSize: '14px', resize: 'none' }}
              ></textarea>
            </div>
            <div style={{ padding: '15px', display: 'flex', alignItems: 'center', gap: '15px' }}>
              <button 
                onClick={handleSendEmail}
                style={{ backgroundColor: 'var(--primary)', color: 'white', padding: '10px 24px', borderRadius: '20px', fontWeight: '500', cursor: 'pointer' }}
              >Send</button>
              <Paperclip size={18} color="#5f6368" />
              <MoreVertical size={18} color="#5f6368" style={{ marginLeft: 'auto' }} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MailPage;
