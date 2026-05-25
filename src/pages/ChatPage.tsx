import React, { useState } from 'react';
import { 
  Plus, Search, Settings, 
  Hash,
  Send, Paperclip, MoreVertical,
  Phone, Video,
  Search as SearchIcon, Image as ImageIcon, Smile as SmileIcon,
  MessageSquare, UserPlus, Info
} from 'lucide-react';
import AppsMenu from '../components/AppsMenu';
import ProfileMenu from '../components/ProfileMenu';
import { useNavigate } from 'react-router-dom';
const logo = '/rizqara.png';

import { updateSEO } from '../utils/seo';

interface ChatMessage {
  sender: string;
  time: string;
  text: string;
}

interface ChatMessagesState {
  [key: string]: ChatMessage[];
}

const ChatPage: React.FC = () => {
  const navigate = useNavigate();
  const authDataStr = localStorage.getItem('rizqara_auth');
  const auth = authDataStr ? JSON.parse(authDataStr) : null;
  const isLoggedIn = auth?.isLoggedIn === true;
  const isAdmin = auth?.isAdmin === true;

  React.useEffect(() => {
    updateSEO(
      "Rizqara Chat - Real-time Secure Collaboration",
      "Connect with teams, colleagues, and family using Rizqara Chat's highly secure real-time messaging space."
    );
  }, []);

  React.useEffect(() => {
    if (!isLoggedIn) {
      navigate('/signin', { replace: true });
    }
  }, [isLoggedIn, navigate]);

  const [activeChat, setActiveChat] = useState(() => {
    return localStorage.getItem('rizqara_chat_activeChat') || (isAdmin ? 'John Doe' : '');
  });

  const [inputMsg, setInputMsg] = useState('');

  const [chatMessages, setChatMessages] = useState<ChatMessagesState>(() => {
    const cached = localStorage.getItem('rizqara_chat_messages');
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch (err) {
        console.error('Error loading cached chat messages:', err);
      }
    }
    // Default initial mock messages
    return {
      'John Doe': [
        { sender: 'John Doe', time: '10:00 AM', text: "Hi there! I've been checking out the new Rizqara suite. The deep maroon theme is absolutely stunning. It feels very premium and professional." },
        { sender: 'You', time: '10:05 AM', text: "Thanks! We've been working hard to ensure every detail matches the high standards of a world-class ecosystem. Every app is built to be 'same to same' in terms of quality." }
      ],
      'Alice Smith': [
        { sender: 'Alice Smith', time: 'Yesterday', text: "The maroon theme looks great." },
        { sender: 'You', time: 'Yesterday', text: "Thank you, Alice! Let me know if you have any feedback." }
      ],
      'Bob Wilson': [
        { sender: 'Bob Wilson', time: '2 days ago', text: "Can we discuss the maps API?" },
        { sender: 'You', time: '2 days ago', text: "Sure, let's schedule a call tomorrow." }
      ]
    };
  });

  // Sync to localStorage
  React.useEffect(() => {
    localStorage.setItem('rizqara_chat_activeChat', activeChat);
  }, [activeChat]);

  React.useEffect(() => {
    localStorage.setItem('rizqara_chat_messages', JSON.stringify(chatMessages));
  }, [chatMessages]);

  const handleSendMessage = () => {
    if (!inputMsg.trim() || !activeChat) return;
    const newMsg = {
      sender: 'You',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: inputMsg.trim()
    };
    setChatMessages((prev: ChatMessagesState) => ({
      ...prev,
      [activeChat]: [...(prev[activeChat] || []), newMsg]
    }));
    setInputMsg('');
  };

  const contacts = isAdmin ? [
    { name: 'John Doe', status: 'online', lastMsg: 'Hey! How is the search engine?' },
    { name: 'Alice Smith', status: 'away', lastMsg: 'The maroon theme looks great.' },
    { name: 'Bob Wilson', status: 'offline', lastMsg: 'Can we discuss the maps API?' },
  ] : [];

  const spaces = isAdmin ? ['General', 'Development', 'Design', 'Marketing'] : [];

  if (!isLoggedIn) {
    return null;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', backgroundColor: 'white' }}>
      {/* Header */}
      <header style={{ 
        display: 'flex', alignItems: 'center', padding: '8px 16px', borderBottom: '1px solid #e0e0e0',
        justifyContent: 'space-between', zIndex: 100, backgroundColor: 'white'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <img src={logo} alt="Rizqara Chat" style={{ height: '70px', marginTop: '-15px', marginBottom: '-15px' }} fetchPriority="high" decoding="async" />
          <span style={{ fontSize: '22px', color: '#5f6368', marginLeft: '4px' }}>Chat</span>
        </div>

        <div style={{ 
          flex: 0.4, display: 'flex', alignItems: 'center', backgroundColor: '#f1f3f4', 
          padding: '0 15px', borderRadius: '8px', height: '40px', maxWidth: '600px'
        }}>
          <Search size={18} color="#5f6368" />
          <input 
            type="text" 
            placeholder="Find people, spaces, or messages" 
            style={{ flex: 1, border: 'none', backgroundColor: 'transparent', padding: '8px', fontSize: '14px' }} 
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: '#eaf1fb', padding: '6px 12px', borderRadius: '20px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#1e8e3e' }}></div>
            <span style={{ fontSize: '13px', fontWeight: '500' }}>Active</span>
          </div>
          <Settings size={20} color="#5f6368" />
          <AppsMenu />
          <ProfileMenu />
        </div>
      </header>

      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {/* Sidebar */}
        <aside style={{ width: '280px', borderRight: '1px solid #e0e0e0', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '12px 16px' }}>
            <button style={{ 
              display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 20px', 
              backgroundColor: 'white', border: '1px solid #dadce0', borderRadius: '24px',
              width: '100%', boxShadow: '0 1px 2px rgba(60,64,67,0.3)', fontWeight: '500', fontSize: '14px'
            }}>
              <Plus size={20} color="var(--primary)" />
              New chat
            </button>
          </div>

          <div style={{ overflowY: 'auto', flex: 1 }}>
            <div style={{ padding: '8px 24px', fontSize: '12px', fontWeight: '600', color: '#5f6368', textTransform: 'uppercase', display: 'flex', justifyContent: 'space-between' }}>
              Direct messages <Plus size={14} />
            </div>
            {contacts.map((user) => (
              <div key={user.name} 
                onClick={() => setActiveChat(user.name)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 24px',
                  cursor: 'pointer', backgroundColor: activeChat === user.name ? '#e8f0fe' : 'transparent',
                  color: activeChat === user.name ? 'var(--primary)' : '#3c4043'
                }}
                onMouseEnter={(e) => activeChat !== user.name && (e.currentTarget.style.backgroundColor = '#f1f3f4')}
                onMouseLeave={(e) => activeChat !== user.name && (e.currentTarget.style.backgroundColor = 'transparent')}
              >
                <div style={{ position: 'relative' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#dadce0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px' }}>
                    {user.name[0]}
                  </div>
                  <div style={{ 
                    position: 'absolute', bottom: 0, right: 0, width: '10px', height: '10px', 
                    borderRadius: '50%', backgroundColor: user.status === 'online' ? '#1e8e3e' : user.status === 'away' ? '#f9ab00' : '#dadce0',
                    border: '2px solid white'
                  }}></div>
                </div>
                <div style={{ flex: 1, overflow: 'hidden' }}>
                  <div style={{ fontSize: '14px', fontWeight: activeChat === user.name ? '600' : '400' }}>{user.name}</div>
                  <div style={{ fontSize: '12px', color: '#70757a', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.lastMsg}</div>
                </div>
              </div>
            ))}

            <div style={{ padding: '16px 24px 8px', fontSize: '12px', fontWeight: '600', color: '#5f6368', textTransform: 'uppercase', display: 'flex', justifyContent: 'space-between' }}>
              Spaces <Plus size={14} />
            </div>
            {spaces.map((space) => (
              <div key={space} style={{
                display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 24px',
                cursor: 'pointer', color: '#3c4043'
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#f1f3f4')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
              >
                <Hash size={18} color="#5f6368" />
                <span style={{ fontSize: '14px' }}>{space}</span>
              </div>
            ))}
          </div>
        </aside>

        {/* Chat Content Area */}
        <main style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: 'white' }}>
          {activeChat ? (
            <>
              {/* Chat Header */}
              <div style={{ 
                padding: '12px 24px', borderBottom: '1px solid #e0e0e0', 
                display: 'flex', alignItems: 'center', justifySelf: 'flex-start'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#dadce0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {activeChat[0]}
                  </div>
                  <div>
                    <div style={{ fontWeight: '600', fontSize: '16px' }}>{activeChat}</div>
                    <div style={{ fontSize: '12px', color: '#1e8e3e' }}>Active</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '15px' }}>
                  <button className="icon-button"><Phone size={20} color="#5f6368" /></button>
                  <button className="icon-button"><Video size={20} color="#5f6368" /></button>
                  <button className="icon-button"><SearchIcon size={20} color="#5f6368" /></button>
                  <button className="icon-button"><MoreVertical size={20} color="#5f6368" /></button>
                </div>
              </div>

              {/* Messages Area */}
              <div style={{ flex: 1, padding: '24px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ alignSelf: 'center', backgroundColor: '#f1f3f4', padding: '4px 12px', borderRadius: '12px', fontSize: '12px', color: '#5f6368', marginBottom: '10px' }}>
                  Today
                </div>

                {(chatMessages[activeChat] || []).map((msg: ChatMessage, index: number) => {
                  const isYou = msg.sender === 'You';
                  return (
                    <div 
                      key={index}
                      style={{ 
                        display: 'flex', 
                        gap: '12px', 
                        alignSelf: isYou ? 'flex-end' : 'flex-start',
                        flexDirection: isYou ? 'row-reverse' : 'row'
                      }}
                    >
                      <div style={{ 
                        width: '32px', 
                        height: '32px', 
                        borderRadius: '50%', 
                        backgroundColor: isYou ? 'var(--primary)' : '#dadce0', 
                        flexShrink: 0, 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center',
                        color: isYou ? 'white' : 'black'
                      }}>
                        {isYou ? 'R' : activeChat[0]}
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', alignItems: isYou ? 'flex-end' : 'flex-start' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexDirection: isYou ? 'row' : 'row-reverse' }}>
                          <span style={{ fontSize: '12px', color: '#70757a' }}>{msg.time}</span>
                          <span style={{ fontWeight: '600', fontSize: '14px' }}>{msg.sender}</span>
                        </div>
                        <div style={{ 
                          backgroundColor: isYou ? 'var(--primary)' : '#f1f3f4', 
                          color: isYou ? 'white' : 'black', 
                          padding: '10px 16px', 
                          borderRadius: isYou ? '16px 16px 0 16px' : '0 16px 16px 16px', 
                          fontSize: '14px', 
                          maxWidth: '600px',
                          wordBreak: 'break-word'
                        }}>
                          {msg.text}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Input Area */}
              <div style={{ padding: '0 24px 24px' }}>
                <form 
                  onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
                  style={{ 
                    border: '1px solid #dadce0', borderRadius: '24px', padding: '8px 16px',
                    display: 'flex', alignItems: 'center', gap: '12px', backgroundColor: 'white'
                  }}
                >
                  <Plus size={20} color="#5f6368" />
                  <input 
                    type="text" 
                    placeholder={`Message ${activeChat}`} 
                    value={inputMsg}
                    onChange={(e) => setInputMsg(e.target.value)}
                    style={{ flex: 1, border: 'none', padding: '10px', fontSize: '14px', outline: 'none' }} 
                  />
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <SmileIcon size={20} color="#5f6368" style={{ cursor: 'pointer' }} />
                    <ImageIcon size={20} color="#5f6368" style={{ cursor: 'pointer' }} />
                    <Paperclip size={20} color="#5f6368" style={{ cursor: 'pointer' }} />
                    <button 
                      type="submit" 
                      style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                    >
                      <Send size={20} color="var(--primary)" />
                    </button>
                  </div>
                </form>
              </div>
            </>
          ) : (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#70757a', padding: '40px' }}>
              <MessageSquare size={64} style={{ opacity: 0.1, marginBottom: '20px' }} />
              <h3 style={{ fontSize: '20px', fontWeight: '500', marginBottom: '8px', color: '#202124' }}>No active chat</h3>
              <p style={{ fontSize: '14px' }}>Choose a contact or create a space to start chatting</p>
            </div>
          )}
        </main>

        {/* Right Sidebar */}
        <aside style={{ width: '56px', borderLeft: '1px solid #e0e0e0', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px 0', gap: '25px' }}>
          <div className="icon-button"><UserPlus size={20} color="#5f6368" /></div>
          <div className="icon-button"><Info size={20} color="#5f6368" /></div>
          <div style={{ height: '1px', width: '20px', backgroundColor: '#dadce0', margin: '10px 0' }}></div>
          <div className="icon-button"><AppsMenu /></div>
        </aside>
      </div>
    </div>
  );
};

export default ChatPage;
