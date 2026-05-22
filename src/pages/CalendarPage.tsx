import React from 'react';
import { 
  Menu, ChevronLeft, ChevronRight, Search, 
  Settings, HelpCircle, Plus, ChevronDown, CheckSquare,
  Lightbulb, Users
} from 'lucide-react';
import AppsMenu from '../components/AppsMenu';
import ProfileMenu from '../components/ProfileMenu';
import { useNavigate } from 'react-router-dom';
const logo = '/rizqara.png';
import { motion } from 'framer-motion';

import { updateSEO } from '../utils/seo';

const CalendarPage: React.FC = () => {
  const navigate = useNavigate();
  const authDataStr = localStorage.getItem('rizqara_auth');
  const auth = authDataStr ? JSON.parse(authDataStr) : null;
  const isLoggedIn = auth?.isLoggedIn === true;
  const isAdmin = auth?.isAdmin === true;

  React.useEffect(() => {
    updateSEO(
      "Rizqara Calendar - Smart Scheduling & Planning",
      "Organize your day, schedule meetings, and set smart productivity reminders with Rizqara Calendar."
    );
  }, []);

  React.useEffect(() => {
    if (!isLoggedIn) {
      navigate('/signin', { replace: true });
    }
  }, [isLoggedIn, navigate]);

  const selectedDay = 19;
  const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  
  // Mini calendar generator
  const miniCalendarDays = Array.from({ length: 35 }, (_, i) => i - 4); // May 2026

  if (!isLoggedIn) {
    return null;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', backgroundColor: 'white' }}>
      {/* Header */}
      <header style={{ 
        display: 'flex', alignItems: 'center', padding: '8px 16px', borderBottom: '1px solid #dadce0',
        justifyContent: 'space-between', zIndex: 100
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button style={{ padding: '10px' }} className="icon-button"><Menu size={20} color="#5f6368" /></button>
          <img src={logo} alt="Rizqara Calendar" style={{ height: '70px', marginLeft: '8px', marginTop: '-15px', marginBottom: '-15px' }} fetchPriority="high" decoding="async" />
          <span style={{ fontSize: '22px', color: '#5f6368', marginLeft: '4px' }}>Calendar</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button style={{ 
            border: '1px solid #dadce0', padding: '6px 16px', borderRadius: '4px',
            fontSize: '14px', fontWeight: '500', backgroundColor: 'white'
          }}>Today</button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginLeft: '10px' }}>
            <button className="icon-button"><ChevronLeft size={20} color="#5f6368" /></button>
            <button className="icon-button"><ChevronRight size={20} color="#5f6368" /></button>
          </div>
          <span style={{ fontSize: '22px', marginLeft: '10px', color: '#3c4043' }}>May 2026</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <Search size={20} color="#5f6368" />
          <HelpCircle size={20} color="#5f6368" />
          <Settings size={20} color="#5f6368" />
          <div style={{ 
            border: '1px solid #dadce0', padding: '6px 12px', borderRadius: '4px',
            fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer'
          }}>Month <ChevronDown size={16} /></div>
          <AppsMenu />
          <ProfileMenu />
        </div>
      </header>

      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {/* Sidebar */}
        <aside style={{ width: '256px', padding: '16px', borderRight: '1px solid #dadce0', display: 'flex', flexDirection: 'column' }}>
          <button style={{ 
            display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 24px', 
            backgroundColor: 'white', borderRadius: '24px', width: 'fit-content',
            marginBottom: '24px', boxShadow: '0 1px 3px 0 rgba(60,64,67,0.30)', border: 'none',
            transition: 'box-shadow 0.2s'
          }}
          onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 4px 8px 3px rgba(60,64,67,0.15)')}
          onMouseLeave={(e) => (e.currentTarget.style.boxShadow = '0 1px 3px 0 rgba(60,64,67,0.30)')}
          >
            <Plus size={24} color="var(--primary)" />
            <span style={{ fontWeight: '500', fontSize: '14px' }}>Create</span>
          </button>

          {/* Mini Calendar */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 8px', marginBottom: '8px' }}>
              <span style={{ fontSize: '14px', fontWeight: '500' }}>May 2026</span>
              <div style={{ display: 'flex', gap: '10px' }}>
                <ChevronLeft size={16} color="#5f6368" />
                <ChevronRight size={16} color="#5f6368" />
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', textAlign: 'center' }}>
              {days.map(d => <span key={d} style={{ fontSize: '10px', color: '#70757a', padding: '4px 0' }}>{d[0]}</span>)}
              {miniCalendarDays.map((d, i) => (
                <div key={i} style={{ 
                  fontSize: '11px', padding: '6px 0', borderRadius: '50%', cursor: 'pointer',
                  backgroundColor: d === selectedDay ? '#d3e3fd' : 'transparent',
                  color: d === selectedDay ? 'var(--primary)' : (d > 0 && d <= 31 ? '#3c4043' : '#dadce0'),
                  fontWeight: d === selectedDay ? '700' : '400'
                }}>
                  {d > 0 && d <= 31 ? d : ''}
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <div style={{ fontSize: '14px', fontWeight: '500', marginBottom: '12px', display: 'flex', justifyContent: 'space-between' }}>
              My calendars <ChevronDown size={16} />
            </div>
            {[
              { label: 'Rizqara User', color: '#6D0000' },
              { label: 'Birthdays', color: '#1a73e8' },
              { label: 'Tasks', color: '#1e8e3e' }
            ].map((cal) => (
              <div key={cal.label} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '6px 0' }}>
                <div style={{ width: '18px', height: '18px', borderRadius: '4px', border: `2px solid ${cal.color}`, backgroundColor: cal.color }}></div>
                <span style={{ fontSize: '14px', color: '#3c4043' }}>{cal.label}</span>
              </div>
            ))}
          </div>
        </aside>

        {/* Calendar Grid */}
        <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', borderBottom: '1px solid #dadce0' }}>
            {days.map((day) => (
              <div key={day} style={{ 
                textAlign: 'center', padding: '8px', fontSize: '11px', color: '#70757a', fontWeight: '500',
                borderRight: '1px solid #dadce0'
              }}>{day}</div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gridTemplateRows: 'repeat(5, 1fr)', flex: 1 }}>
            {Array.from({ length: 35 }).map((_, i) => {
              const dayNum = i - 4; // Offset for May 2026
              const isToday = dayNum === 19;
              return (
                <div key={i} style={{ 
                  borderRight: '1px solid #dadce0', borderBottom: '1px solid #dadce0',
                  padding: '8px', display: 'flex', flexDirection: 'column',
                  backgroundColor: 'white'
                }}>
                  <div style={{ 
                    textAlign: 'center', fontSize: '12px', fontWeight: isToday ? '700' : '500',
                    color: isToday ? 'white' : '#70757a',
                    backgroundColor: isToday ? 'var(--primary)' : 'transparent',
                    width: '24px', height: '24px', borderRadius: '50%', lineHeight: '24px',
                    margin: '0 auto 4px'
                  }}>
                    {dayNum > 0 && dayNum <= 31 ? dayNum : ''}
                  </div>
                  
                  {isAdmin && dayNum === 19 && (
                    <motion.div 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      style={{ 
                        backgroundColor: 'var(--primary)', color: 'white', fontSize: '12px', 
                        padding: '4px 8px', borderRadius: '4px', marginTop: '4px',
                        overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                        fontWeight: '500', cursor: 'pointer'
                      }}
                    >
                      10am Rizqara Launch
                    </motion.div>
                  )}

                  {isAdmin && dayNum === 25 && (
                    <div style={{ 
                      backgroundColor: '#e8f0fe', color: '#1a73e8', fontSize: '12px', 
                      padding: '4px 8px', borderRadius: '4px', marginTop: '4px',
                      overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                      fontWeight: '500'
                    }}>
                      9am Design Review
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </main>

        {/* Right Sidebar */}
        <aside style={{ width: '56px', borderLeft: '1px solid #dadce0', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '15px 0', gap: '25px' }}>
          <div className="icon-button"><CheckSquare size={20} color="#1a73e8" /></div>
          <div className="icon-button"><Lightbulb size={20} color="#f9ab00" /></div>
          <div className="icon-button"><Users size={20} color="#1a73e8" /></div>
          <div style={{ height: '1px', width: '20px', backgroundColor: '#dadce0', margin: '10px 0' }}></div>
          <div className="icon-button"><Plus size={20} color="#5f6368" /></div>
        </aside>
      </div>
    </div>
  );
};

export default CalendarPage;
