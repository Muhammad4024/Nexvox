import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useLayoutEffect } from 'react';
import './index.css';
import App from './App';
import UnifiedInbox from './pages/UnifiedInbox';
import BroadcastCampaigns from './pages/BroadcastCampaigns';
import ChatbotBuilder from './pages/ChatbotBuilder';
import TeamCollaboration from './pages/TeamCollaboration';
import AnalyticsReports from './pages/AnalyticsReports';
import SmartAutomations from './pages/SmartAutomations';

// Fires synchronously before every page paint on any route change.
// Resets overflow (Loader may have locked it) and jumps scroll to top
// instantly, bypassing html { scroll-behavior: smooth }.
function NavigationReset() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    document.body.style.overflow = '';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <NavigationReset />
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/features/unified-inbox" element={<UnifiedInbox />} />
      <Route path="/features/broadcast-campaigns" element={<BroadcastCampaigns />} />
      <Route path="/features/chatbot-builder" element={<ChatbotBuilder />} />
      <Route path="/features/team-collaboration" element={<TeamCollaboration />} />
      <Route path="/features/analytics-reports" element={<AnalyticsReports />} />
      <Route path="/features/smart-automations" element={<SmartAutomations />} />
    </Routes>
  </BrowserRouter>
);
