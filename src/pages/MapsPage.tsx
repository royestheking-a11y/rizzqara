import React, { useState, useEffect } from 'react';
import { 
  Menu, Search, MapPin, Navigation, 
  Plus, Minus, Star, Clock, 
  Phone, Globe, Share2
} from 'lucide-react';
import AppsMenu from '../components/AppsMenu';
import ProfileMenu from '../components/ProfileMenu';
import mapImg from '../assets/map.png';
import { motion } from 'framer-motion';
import { updateSEO } from '../utils/seo';

const MapsPage: React.FC = () => {
  useEffect(() => {
    updateSEO(
      "Rizqara Maps - Precise Geolocation & Navigation",
      "Explore routes, check live traffic updates, and search locations globally with Rizqara Maps."
    );
  }, []);

  const [showResults, setShowResults] = useState(false);

  return (
    <div style={{ display: 'flex', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      {/* Sidebar / Results Panel */}
      <div style={{ 
        width: showResults ? '400px' : '0', 
        height: '100%', 
        backgroundColor: 'white', 
        transition: 'width 0.3s ease',
        zIndex: 20,
        overflowY: 'auto',
        boxShadow: '0 0 20px rgba(0,0,0,0.1)'
      }}>
        {showResults && (
          <div style={{ padding: '0' }}>
            <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=60" alt="Restaurant" style={{ width: '100%', height: '200px', objectFit: 'cover' }} loading="lazy" decoding="async" />
            <div style={{ padding: '24px' }}>
              <h1 style={{ fontSize: '24px', marginBottom: '4px' }}>Rizqara Fine Dining</h1>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <span style={{ color: '#e37400', fontWeight: '500' }}>4.8</span>
                <div style={{ display: 'flex' }}>{[1,2,3,4,5].map(i => <Star key={i} size={14} fill="#e37400" color="#e37400" />)}</div>
                <span style={{ color: '#70757a' }}>(1,234 reviews)</span>
              </div>
              <div style={{ color: '#70757a', fontSize: '14px', marginBottom: '24px' }}>Restaurant • $$$ • Open until 11:00 PM</div>
              
              <div style={{ display: 'flex', gap: '20px', borderBottom: '1px solid #dadce0', paddingBottom: '20px', marginBottom: '20px' }}>
                <div style={{ textAlign: 'center', flex: 1 }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '50%', border: '1px solid #dadce0', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px' }}><Navigation size={18} color="var(--primary)" /></div>
                  <div style={{ fontSize: '12px', color: 'var(--primary)', fontWeight: '500' }}>Directions</div>
                </div>
                <div style={{ textAlign: 'center', flex: 1 }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '50%', border: '1px solid #dadce0', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px' }}><Star size={18} color="var(--primary)" /></div>
                  <div style={{ fontSize: '12px', color: 'var(--primary)', fontWeight: '500' }}>Save</div>
                </div>
                <div style={{ textAlign: 'center', flex: 1 }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '50%', border: '1px solid #dadce0', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px' }}><MapPin size={18} color="var(--primary)" /></div>
                  <div style={{ fontSize: '12px', color: 'var(--primary)', fontWeight: '500' }}>Nearby</div>
                </div>
                <div style={{ textAlign: 'center', flex: 1 }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '50%', border: '1px solid #dadce0', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px' }}><Share2 size={18} color="var(--primary)" /></div>
                  <div style={{ fontSize: '12px', color: 'var(--primary)', fontWeight: '500' }}>Share</div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                  <MapPin size={20} color="var(--primary)" />
                  <div style={{ fontSize: '14px' }}>123 Rizqara Avenue, Dhaka, Bangladesh</div>
                </div>
                <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                  <Clock size={20} color="var(--primary)" />
                  <div style={{ fontSize: '14px' }}>Open • Closes 11:00 PM</div>
                </div>
                <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                  <Phone size={20} color="var(--primary)" />
                  <div style={{ fontSize: '14px' }}>+880 1234 567890</div>
                </div>
                <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                  <Globe size={20} color="var(--primary)" />
                  <div style={{ fontSize: '14px' }}>rizqara.com</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Map Content */}
      <div style={{ flex: 1, position: 'relative' }}>
        {/* Search Overlay */}
        <div style={{ 
          position: 'absolute', 
          top: '12px', 
          left: '12px', 
          zIndex: 30,
          display: 'flex',
          flexDirection: 'column',
          gap: '12px'
        }}>
          <div style={{ 
            width: '392px', 
            backgroundColor: 'white', 
            borderRadius: '8px', 
            boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
            display: 'flex',
            alignItems: 'center',
            padding: '0 12px',
            height: '48px'
          }}>
            <button style={{ padding: '8px' }} onClick={() => setShowResults(!showResults)}><Menu size={20} color="#5f6368" /></button>
            <input 
              type="text" 
              placeholder="Search Rizqara Maps" 
              onFocus={() => setShowResults(true)}
              style={{ flex: 1, border: 'none', padding: '10px', fontSize: '16px' }} 
            />
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <Search size={20} color="#5f6368" style={{ cursor: 'pointer' }} />
              <div style={{ width: '1px', height: '24px', backgroundColor: '#e0e0e0' }}></div>
              <Navigation size={20} color="var(--primary)" style={{ cursor: 'pointer' }} />
            </div>
          </div>

          {!showResults && (
            <div style={{ display: 'flex', gap: '8px' }}>
              {['Restaurants', 'Hotels', 'Museums', 'Transit'].map((tag) => (
                <button key={tag} style={{ 
                  backgroundColor: 'white', padding: '8px 16px', borderRadius: '24px', 
                  fontSize: '14px', boxShadow: '0 1px 4px rgba(0,0,0,0.3)', border: 'none',
                  whiteSpace: 'nowrap', fontWeight: '500'
                }}>{tag}</button>
              ))}
            </div>
          )}
        </div>

        {/* Top Right Controls */}
        <div style={{ position: 'absolute', top: '12px', right: '12px', zIndex: 30, display: 'flex', gap: '12px', alignItems: 'center' }}>
          <div style={{ backgroundColor: 'white', padding: '4px', borderRadius: '50%', boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>
            <AppsMenu />
          </div>
          <ProfileMenu />
        </div>

        {/* Map Background */}
        <div style={{ 
          width: '100%', 
          height: '100%', 
          backgroundImage: `url(${mapImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          cursor: 'grab'
        }}>
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}>
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              whileHover={{ scale: 1.1 }}
              style={{ position: 'relative', cursor: 'pointer' }}
              onClick={() => setShowResults(true)}
            >
              <MapPin size={40} color="var(--primary)" fill="var(--primary)" fillOpacity={0.3} />
              <div style={{ 
                position: 'absolute', top: '-35px', left: '50%', transform: 'translateX(-50%)',
                backgroundColor: 'white', padding: '4px 10px', borderRadius: '4px',
                fontSize: '12px', fontWeight: '700', boxShadow: '0 1px 4px rgba(0,0,0,0.3)',
                whiteSpace: 'nowrap'
              }}>Rizqara Fine Dining</div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Right Controls */}
        <div style={{ position: 'absolute', bottom: '30px', right: '12px', zIndex: 30, display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <button style={{ backgroundColor: 'white', padding: '10px', borderRadius: '2px', boxShadow: '0 1px 4px rgba(0,0,0,0.3)' }}><Plus size={20} color="#5f6368" /></button>
          <button style={{ backgroundColor: 'white', padding: '10px', borderRadius: '2px', boxShadow: '0 1px 4px rgba(0,0,0,0.3)' }}><Minus size={20} color="#5f6368" /></button>
        </div>
      </div>
    </div>
  );
};

export default MapsPage;
