import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, Search, User, Mail, Rocket, CheckCircle2 } from 'lucide-react';
import { updateSEO } from '../utils/seo';
const logo = '/rizqara.png';

const PageLayout: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div style={{ minHeight: '100vh', backgroundColor: 'white' }}>
    <header style={{ 
      padding: '20px 40px', 
      borderBottom: '1px solid #dadce0', 
      display: 'flex', 
      alignItems: 'center', 
      gap: '20px' 
    }}>
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#5f6368', textDecoration: 'none' }}>
        <ChevronLeft size={20} />
        <img src={logo} alt="Rizqara" style={{ height: '50px' }} fetchPriority="high" decoding="async" />
      </Link>
      <h1 style={{ fontSize: '20px', fontWeight: '400', color: '#3c4043' }}>{title}</h1>
    </header>
    <main style={{ maxWidth: '800px', margin: '0 auto', padding: '60px 20px' }}>
      {children}
    </main>
    <footer style={{ 
      backgroundColor: '#f2f2f2', 
      padding: '20px', 
      textAlign: 'center', 
      fontSize: '14px', 
      color: '#70757a',
      marginTop: 'auto'
    }}>
      © 2026 Rizqara Inc.
    </footer>
  </div>
);

export const AboutPage: React.FC = () => {
  useEffect(() => {
    updateSEO(
      "About Rizqara - Our Core Philosophy & Mission",
      "Discover Rizqara's mission to organize global information securely, respecting user privacy and simplicity."
    );
  }, []);
  return (
    <PageLayout title="About Rizqara">
      <h2 style={{ fontSize: '32px', marginBottom: '24px' }}>Our mission is to organize the world's information and make it universally accessible and useful.</h2>
      <p style={{ fontSize: '16px', lineHeight: '1.6', marginBottom: '20px' }}>
        Rizqara started in a small room with a big dream: to create a search engine that truly understands what you're looking for, while respecting your privacy and delivering a premium experience.
      </p>
      <p style={{ fontSize: '16px', lineHeight: '1.6' }}>
        Today, Rizqara is a global technology leader, providing tools for search, communication, and productivity to millions of users worldwide.
      </p>
    </PageLayout>
  );
};

export const AdvertisingPage: React.FC = () => {
  useEffect(() => {
    updateSEO(
      "Rizqara Advertising - Grow Your Business Locally",
      "Reach target customers search-wide with Rizqara Ads. Maximize conversion with high-performing click-through rates."
    );
  }, []);
  return (
    <PageLayout title="Advertising">
      <h2 style={{ fontSize: '32px', marginBottom: '24px' }}>Grow your business with Rizqara Ads</h2>
      <p style={{ fontSize: '16px', lineHeight: '1.6', marginBottom: '20px' }}>
        Be there when customers are looking for businesses like yours on Rizqara Search. Only pay for results, like clicks to your website or calls to your business.
      </p>
      <button className="primary-button" style={{ padding: '12px 40px' }}>Start Now</button>
    </PageLayout>
  );
};

export const BusinessPage: React.FC = () => {
  useEffect(() => {
    updateSEO(
      "Rizqara Business - Advanced Digital Workspace Solutions",
      "Empower your organization with enterprise cloud solutions, data collaboration tools, and custom business workspaces."
    );
  }, []);
  return (
    <PageLayout title="Business Solutions">
      <h2 style={{ fontSize: '32px', marginBottom: '24px' }}>Tools to help your business succeed</h2>
      <p style={{ fontSize: '16px', lineHeight: '1.6', marginBottom: '20px' }}>
        From Rizqara Workspace to advanced cloud solutions, we provide the infrastructure you need to scale your operations and reach more customers.
      </p>
    </PageLayout>
  );
};

export const HowSearchWorksPage: React.FC = () => {
  useEffect(() => {
    updateSEO(
      "How Search Works - Inside Rizqara Indexing & Ranking",
      "Learn how Rizqara crawls, indexes, and ranks billions of web pages safely in fractions of a second."
    );
  }, []);
  return (
    <PageLayout title="How Search Works">
      <h2 style={{ fontSize: '32px', marginBottom: '24px' }}>From the web to your screen</h2>
      <p style={{ fontSize: '16px', lineHeight: '1.6', marginBottom: '20px' }}>
        When you search on Rizqara, our algorithms sort through hundreds of billions of webpages in our Search index to find the most relevant, useful results in a fraction of a second.
      </p>
    </PageLayout>
  );
};

export const PrivacyPage: React.FC = () => {
  useEffect(() => {
    updateSEO(
      "Privacy Policy - Your Data Protection Rights",
      "Review Rizqara's ironclad commitment to protecting your personal information. Read our transparent privacy choices."
    );
  }, []);
  return (
    <PageLayout title="Privacy Policy">
      <h2 style={{ fontSize: '32px', marginBottom: '24px' }}>We protect your privacy</h2>
      <p style={{ fontSize: '16px', lineHeight: '1.6', marginBottom: '20px' }}>
        When you use our services, you’re trusting us with your information. We understand this is a big responsibility and work hard to protect your information and put you in control.
      </p>
    </PageLayout>
  );
};

export const TermsPage: React.FC = () => {
  useEffect(() => {
    updateSEO(
      "Terms of Service - Rizqara Ecosystem Policies",
      "Read our terms of service, guidelines, and user commitments for safe usage of the Rizqara digital platform."
    );
  }, []);
  return (
    <PageLayout title="Terms of Service">
      <h2 style={{ fontSize: '32px', marginBottom: '24px' }}>Our commitment to you</h2>
      <p style={{ fontSize: '16px', lineHeight: '1.6', marginBottom: '20px' }}>
        By using Rizqara, you agree to our terms. We promise to provide reliable services and expect our users to respect our platform and community.
      </p>
    </PageLayout>
  );
};

export const SettingsPage: React.FC = () => {
  const [theme, setTheme] = useState(() => {
    return document.documentElement.getAttribute('data-theme') || localStorage.getItem('rizqara_theme') || 'light';
  });

  const [lang, setLang] = useState(() => localStorage.getItem('rizqara_language') || 'en');
  const [safeSearch, setSafeSearch] = useState(true);

  const [bookmarks, setBookmarks] = useState<any[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('rizqara_bookmarks') || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    updateSEO(
      "Search Settings - Customize Rizqara Search Defaults",
      "Adjust SafeSearch levels, toggle beautiful premium dark mode appearance, and manage search parameters."
    );
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
    localStorage.setItem('rizqara_theme', nextTheme);
  };

  const changeLanguage = (code: string) => {
    setLang(code);
    localStorage.setItem('rizqara_language', code);
  };

  const clearBookmarks = () => {
    if (window.confirm('Are you sure you want to clear all your saved bookmarks?')) {
      setBookmarks([]);
      localStorage.setItem('rizqara_bookmarks', '[]');
    }
  };

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'bn', name: 'বাংলা (Bangla)' },
    { code: 'hi', name: 'हिन्दी (Hindi)' },
    { code: 'ar', name: 'العربية (Arabic)' },
    { code: 'zh', name: '中文 (Chinese)' },
    { code: 'ja', name: '日本語 (Japanese)' },
    { code: 'fr', name: 'Français (French)' },
    { code: 'es', name: 'Español (Spanish)' },
    { code: 'ru', name: 'Русский (Russian)' },
    { code: 'de', name: 'Deutsch (German)' },
    { code: 'pt', name: 'Português (Portuguese)' }
  ];

  return (
    <PageLayout title="Search Settings">
      <h2 style={{ fontSize: '28px', marginBottom: '24px', fontWeight: '500', color: '#202124' }}>Customize your search experience</h2>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        {/* Theme Picker */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', border: '1px solid #dadce0', borderRadius: '8px', backgroundColor: 'white' }}>
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: '500', color: '#202124', marginBottom: '4px' }}>Appearance Mode</h3>
            <p style={{ color: '#70757a', fontSize: '14px' }}>Currently set to <strong>{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</strong></p>
          </div>
          <button 
            onClick={toggleTheme}
            style={{ 
              color: 'var(--primary)', 
              fontWeight: '600', 
              border: '1px solid var(--primary)', 
              padding: '8px 16px', 
              borderRadius: '20px', 
              background: 'transparent',
              cursor: 'pointer',
              fontSize: '13px'
            }}
          >
            Toggle Mode
          </button>
        </div>

        {/* Language Picker */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', border: '1px solid #dadce0', borderRadius: '8px', backgroundColor: 'white' }}>
          <div style={{ flex: 1, marginRight: '20px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '500', color: '#202124', marginBottom: '4px' }}>System Language</h3>
            <p style={{ color: '#70757a', fontSize: '14px' }}>Choose your default search engine and AI overview language</p>
          </div>
          <select 
            value={lang} 
            onChange={(e) => changeLanguage(e.target.value)}
            style={{
              padding: '10px 16px',
              borderRadius: '8px',
              border: '1px solid #dadce0',
              fontSize: '14px',
              color: '#3c4043',
              outline: 'none',
              cursor: 'pointer',
              fontWeight: '500'
            }}
          >
            {languages.map(l => (
              <option key={l.code} value={l.code}>{l.name}</option>
            ))}
          </select>
        </div>

        {/* Bookmarks Manager */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', border: '1px solid #dadce0', borderRadius: '8px', backgroundColor: 'white' }}>
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: '500', color: '#202124', marginBottom: '4px' }}>Bookmarks & Collections</h3>
            <p style={{ color: '#70757a', fontSize: '14px' }}>You have saved <strong>{bookmarks.length}</strong> search results</p>
          </div>
          <button 
            onClick={clearBookmarks}
            disabled={bookmarks.length === 0}
            style={{ 
              color: bookmarks.length === 0 ? '#cccccc' : '#d93025', 
              fontWeight: '600', 
              border: '1px solid ' + (bookmarks.length === 0 ? '#e0e0e0' : '#fad2cf'), 
              padding: '8px 16px', 
              borderRadius: '20px', 
              background: bookmarks.length === 0 ? '#fafafa' : '#fce8e6',
              cursor: bookmarks.length === 0 ? 'default' : 'pointer',
              fontSize: '13px'
            }}
          >
            Clear Bookmarks
          </button>
        </div>

        {/* SafeSearch */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', border: '1px solid #dadce0', borderRadius: '8px', backgroundColor: 'white' }}>
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: '500', color: '#202124', marginBottom: '4px' }}>SafeSearch Filter</h3>
            <p style={{ color: '#70757a', fontSize: '14px' }}>Filters explicit or mature search content</p>
          </div>
          <button 
            onClick={() => setSafeSearch(!safeSearch)}
            style={{ 
              color: safeSearch ? '#1e8e3e' : '#70757a', 
              fontWeight: '600', 
              border: '1px solid ' + (safeSearch ? '#c4eed0' : '#dadce0'), 
              padding: '8px 16px', 
              borderRadius: '20px', 
              background: safeSearch ? '#e6f4ea' : 'transparent',
              cursor: 'pointer',
              fontSize: '13px'
            }}
          >
            {safeSearch ? 'Active' : 'Inactive'}
          </button>
        </div>

      </div>
    </PageLayout>
  );
};

export const HelpPage: React.FC = () => {
  useEffect(() => {
    updateSEO(
      "Help Center - Rizqara Support Center & FAQs",
      "Get step-by-step guides, troubleshooting help, and instant answers to all your Rizqara ecosystem questions."
    );
  }, []);

  const [searchQuery, setSearchQuery] = useState('');
  const helpTopics = [
    { title: 'Search Basics', desc: 'Learn how to filter results, use advanced operators, and search with images.', icon: <Search size={32} style={{ color: 'var(--primary)' }} /> },
    { title: 'Account Settings', desc: 'Manage your profile, change passwords, and configure ecosystem permissions.', icon: <User size={32} style={{ color: 'var(--primary)' }} /> },
    { title: 'Rmail & Communication', desc: 'Troubleshoot inbox sync, manage labels, and customize spam filters.', icon: <Mail size={32} style={{ color: 'var(--primary)' }} /> },
    { title: 'Ecosystem Integration', desc: 'Link Calendar schedules, share Spaces in Chat, and download maps offline.', icon: <Rocket size={32} style={{ color: 'var(--primary)' }} /> }
  ];

  const filteredTopics = helpTopics.filter(t => 
    t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    t.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <PageLayout title="Rizqara Help Center">
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h2 style={{ fontSize: '36px', fontWeight: '500', color: '#202124', marginBottom: '16px' }}>How can we help you?</h2>
        <div style={{ 
          maxWidth: '580px', margin: '0 auto', display: 'flex', alignItems: 'center', 
          backgroundColor: '#f1f3f4', padding: '0 18px', borderRadius: '24px', height: '48px',
          boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
        }}>
          <Search size={20} style={{ color: '#5f6368', marginRight: '10px' }} />
          <input 
            type="text" 
            placeholder="Describe your issue or ask a question..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ flex: 1, border: 'none', backgroundColor: 'transparent', fontSize: '15px', outline: 'none' }}
          />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '20px' }}>
        {filteredTopics.map((topic, i) => (
          <div key={i} style={{ 
            padding: '24px', border: '1px solid #dadce0', borderRadius: '16px', 
            cursor: 'pointer', transition: 'all 0.2s', backgroundColor: 'white'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
            e.currentTarget.style.borderColor = 'var(--primary)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = 'none';
            e.currentTarget.style.borderColor = '#dadce0';
          }}
          >
            <div style={{ fontSize: '32px', marginBottom: '12px' }}>{topic.icon}</div>
            <h3 style={{ fontSize: '18px', fontWeight: '500', marginBottom: '8px', color: '#202124' }}>{topic.title}</h3>
            <p style={{ fontSize: '14px', color: '#5f6368', lineHeight: '1.5' }}>{topic.desc}</p>
          </div>
        ))}
      </div>
    </PageLayout>
  );
};

export const FeedbackPage: React.FC = () => {
  useEffect(() => {
    updateSEO(
      "Submit Feedback - Shape the Future of Rizqara",
      "Report system bugs, suggest new feature enhancements, and share your experience directly with Rizqara engineers."
    );
  }, []);

  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackType, setFeedbackType] = useState('bug');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackText.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };

  if (submitted) {
    return (
      <PageLayout title="Send Feedback">
        <div style={{ textAlign: 'center', padding: '40px 20px' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
            <CheckCircle2 size={64} style={{ color: '#1e8e3e' }} />
          </div>
          <h2 style={{ fontSize: '28px', color: '#202124', marginBottom: '12px', fontWeight: '500' }}>Thank you for your feedback!</h2>
          <p style={{ fontSize: '16px', color: '#5f6368', marginBottom: '32px', maxWidth: '480px', margin: '0 auto 32px' }}>
            Your insights and bug reports help the Rizqara engineering team continuously improve our ecosystem search and communication speed.
          </p>
          <Link to="/" style={{ textDecoration: 'none' }}>
            <button style={{ 
              backgroundColor: 'var(--primary)', color: 'white', padding: '12px 32px', 
              borderRadius: '24px', border: 'none', fontWeight: '500', cursor: 'pointer',
              boxShadow: '0 2px 4px rgba(109, 0, 0, 0.2)'
            }}>
              Return to Search
            </button>
          </Link>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout title="Send Feedback">
      <h2 style={{ fontSize: '32px', marginBottom: '12px', fontWeight: '500', color: '#202124' }}>Help us improve Rizqara</h2>
      <p style={{ fontSize: '15px', color: '#5f6368', marginBottom: '28px' }}>
        Please describe your experience or report any system issues. Our technical team reviews every submission.
      </p>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '600px' }}>
        <div>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#3c4043', marginBottom: '8px' }}>
            What kind of feedback is this?
          </label>
          <div style={{ display: 'flex', gap: '12px' }}>
            {[
              { id: 'bug', label: 'Report a bug' },
              { id: 'suggestion', label: 'Suggest a feature' },
              { id: 'other', label: 'General feedback' }
            ].map(type => (
              <button 
                key={type.id}
                type="button"
                onClick={() => setFeedbackType(type.id)}
                style={{ 
                  flex: 1, padding: '10px 16px', borderRadius: '8px', 
                  border: feedbackType === type.id ? '2px solid var(--primary)' : '1px solid #dadce0',
                  backgroundColor: feedbackType === type.id ? '#fdf2f2' : 'white',
                  color: feedbackType === type.id ? 'var(--primary)' : '#5f6368',
                  fontWeight: '500', cursor: 'pointer', transition: 'all 0.1s'
                }}
              >
                {type.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#3c4043', marginBottom: '8px' }}>
            Describe your feedback
          </label>
          <textarea 
            placeholder="Share your thoughts or describe what went wrong..." 
            value={feedbackText}
            onChange={(e) => setFeedbackText(e.target.value)}
            required
            rows={6}
            style={{ 
              width: '100%', padding: '14px', borderRadius: '8px', border: '1px solid #dadce0',
              fontSize: '15px', outline: 'none', resize: 'vertical', fontFamily: 'inherit'
            }}
          />
        </div>

        <button 
          type="submit" 
          disabled={isSubmitting || !feedbackText.trim()}
          style={{ 
            backgroundColor: isSubmitting || !feedbackText.trim() ? '#cccccc' : 'var(--primary)', 
            color: 'white', padding: '12px 24px', borderRadius: '24px', border: 'none', 
            fontWeight: '500', cursor: feedbackText.trim() ? 'pointer' : 'default', alignSelf: 'flex-start',
            boxShadow: feedbackText.trim() ? '0 2px 4px rgba(109, 0, 0, 0.2)' : 'none',
            display: 'flex', alignItems: 'center', gap: '8px'
          }}
        >
          {isSubmitting ? 'Sending...' : 'Submit Feedback'}
        </button>
      </form>
    </PageLayout>
  );
};
