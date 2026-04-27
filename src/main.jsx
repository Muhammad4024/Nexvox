import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';
import App from './App';
import UnifiedInbox from './pages/UnifiedInbox';
import BroadcastCampaigns from './pages/BroadcastCampaigns';
import ChatbotBuilder from './pages/ChatbotBuilder';
import TeamCollaboration from './pages/TeamCollaboration';
import AnalyticsReports from './pages/AnalyticsReports';
import SmartAutomations from './pages/SmartAutomations';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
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
