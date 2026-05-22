import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SearchPage from './pages/SearchPage';
import MailPage from './pages/MailPage';
import AccountPage from './pages/AccountPage';
import ChatPage from './pages/ChatPage';
import CalendarPage from './pages/CalendarPage';
import MapsPage from './pages/MapsPage';
import SignInPage from './pages/SignInPage';
import SignUpPage from './pages/SignUpPage';
import { 
  AboutPage, AdvertisingPage, BusinessPage, 
  HowSearchWorksPage, PrivacyPage, TermsPage, SettingsPage,
  HelpPage, FeedbackPage
} from './pages/ExtraPages';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<SearchPage />} />
        <Route path="/mail" element={<MailPage />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="/chat" element={<ChatPage />} />
        <Route path="/calendar" element={<CalendarPage />} />
        <Route path="/maps" element={<MapsPage />} />
        <Route path="/signin" element={<SignInPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/advertising" element={<AdvertisingPage />} />
        <Route path="/business" element={<BusinessPage />} />
        <Route path="/how-search-works" element={<HowSearchWorksPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/help" element={<HelpPage />} />
        <Route path="/feedback" element={<FeedbackPage />} />
      </Routes>
    </Router>
  );
};

export default App;
