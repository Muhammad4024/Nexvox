import Lenis from 'lenis';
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
import NexvoxVsWati from './pages/compare/NexvoxVsWati';
import NexvoxVsRespondIo from './pages/compare/NexvoxVsRespondIo';
import NexvoxVsAiSensy from './pages/compare/NexvoxVsAiSensy';
import NexvoxVsInterakt from './pages/compare/NexvoxVsInterakt';
import NexvoxVsTwilio from './pages/compare/NexvoxVsTwilio';
import Solutions from './pages/Solutions';
import IndustrySolution from './pages/IndustrySolution';

// ── Lenis smooth scroll ─────────────────────────────────────────────────────
const lenis = new Lenis({
  duration: 1.15,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // expo-out
  smoothWheel: true,
  wheelMultiplier: 1,
  touchMultiplier: 1.8,
  infinite: false,
});

window.__lenis = lenis;

(function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
})(0);
// ───────────────────────────────────────────────────────────────────────────

// Fires synchronously before every page paint on any route change.
// If the destination has a hash (e.g. /#features), scroll to that element.
// Otherwise jump to the top instantly.
function NavigationReset() {
  const { pathname, hash } = useLocation();
  useLayoutEffect(() => {
    document.body.style.overflow = '';
    const l = window.__lenis;
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        if (l) l.scrollTo(el, { immediate: true });
        else el.scrollIntoView({ behavior: 'instant' });
        window.history.replaceState(window.history.state, '', window.location.pathname);
        return;
      }
    }
    if (l) l.scrollTo(0, { immediate: true });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);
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
      <Route path="/compare/nexvox-vs-wati" element={<NexvoxVsWati />} />
      <Route path="/compare/nexvox-vs-respond-io" element={<NexvoxVsRespondIo />} />
      <Route path="/compare/nexvox-vs-aisensy" element={<NexvoxVsAiSensy />} />
      <Route path="/compare/nexvox-vs-interakt" element={<NexvoxVsInterakt />} />
      <Route path="/compare/nexvox-vs-twilio" element={<NexvoxVsTwilio />} />
      <Route path="/solutions" element={<Solutions />} />
      <Route path="/solutions/:industry" element={<IndustrySolution />} />
    </Routes>
  </BrowserRouter>
);
