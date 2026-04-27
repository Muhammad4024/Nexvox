
import { useEffect } from 'react';

const KB = [
  {
    id: 'greeting',
    patterns: ['hello','hi','hey','good morning','good evening','salaam','assalam','start','help','helo','hii'],
    response: "Hi there! 👋 I'm the Nexvox assistant. I can help you learn about our WhatsApp Business Platform — features, pricing, how to get started, and more.\n\nWhat would you like to know?",
    chips: ['Features', 'Pricing plans', 'Free trial', 'How it works'],
  },
  {
    id: 'what_is',
    patterns: ['what is nexvox','what does nexvox do','about nexvox','tell me about','what you do','your platform','nexvox kya hai'],
    response: "Nexvox is a WhatsApp Business Platform that helps customer support teams manage conversations at scale.\n\nWith Nexvox you get:\n• A unified inbox for all your WhatsApp numbers\n• Broadcast campaigns to thousands at once\n• A no-code chatbot builder\n• Team collaboration & smart routing\n• Real-time analytics & reports\n• Smart automations\n\nWe're live in Pakistan & the MENA region. 🇵🇰",
    chips: ['Pricing plans', 'Features', 'Free trial', 'How it works'],
  },
  {
    id: 'features',
    patterns: ['feature','features','what can','capabilities','what does it include','kya features','functions','tools','inbox','broadcast','chatbot','automation','analytics','report','collaboration','team'],
    response: "Nexvox includes 6 core features:\n\n📥 **Unified Inbox** — All WhatsApp conversations in one shared team inbox. Assign, tag & resolve.\n\n📢 **Broadcast Campaigns** — Send personalised messages to thousands with rich media & analytics.\n\n🤖 **Chatbot Builder** — No-code drag-and-drop flows. Automate FAQs, lead capture & order tracking 24/7.\n\n👥 **Team Collaboration** — Unlimited agents, departments, permissions & smart auto-routing.\n\n📊 **Analytics & Reports** — Real-time dashboards, response times, agent performance & CSV exports.\n\n⚡ **Smart Automations** — Keyword/time/action triggers, after-hours replies & ticket escalation.",
    chips: ['Pricing plans', 'Chatbot details', 'Analytics details', 'Free trial'],
  },
  {
    id: 'pricing',
    patterns: ['price','pricing','cost','plan','plans','how much','fee','fees','charge','charges','rate','rates','pakage','package','kitna','monthly','subscription','pay','payment','pkr','rupee'],
    response: "We have 3 straightforward plans — no per-message fees, no hidden charges:\n\n🟢 **Starter** — PKR 4,999/month\n1 number, 3 agents, shared inbox, broadcast campaigns, basic chatbot (5 flows).\n\n⭐ **Growth** (Most Popular) — PKR 12,999/month\n3 numbers, 15 agents, departments & routing, advanced broadcasts, unlimited chatbot flows, full analytics.\n\n🏢 **Enterprise** — Custom pricing\nUnlimited numbers & agents, CRM/ERP integrations, full API, 99.99% SLA, dedicated account manager & on-site training.",
    chips: ['Starter plan details', 'Growth plan details', 'Enterprise plan', 'Free trial'],
  },
  {
    id: 'starter',
    patterns: ['starter','basic plan','smallest plan','cheapest','4999','5000'],
    response: "**Starter Plan — PKR 4,999/month**\n\nPerfect for small businesses and solo operators getting started.\n\n✅ 1 WhatsApp Number\n✅ 3 Agent Seats\n✅ Shared Inbox\n✅ Broadcast Campaigns\n✅ Basic Chatbot (5 flows)\n❌ Analytics Dashboard\n❌ API Access\n\nGreat for testing the waters before scaling up!",
    chips: ['Growth plan', 'Free trial', 'Contact sales'],
  },
  {
    id: 'growth',
    patterns: ['growth','popular plan','12999','13000','mid plan','middle plan','most popular'],
    response: "**Growth Plan — PKR 12,999/month** ⭐ Most Popular\n\nBuilt for growing teams that need automation and deep analytics.\n\n✅ 3 WhatsApp Numbers\n✅ 15 Agent Seats\n✅ Team Departments & Routing\n✅ Advanced Broadcasts\n✅ Unlimited Chatbot Flows\n✅ Full Analytics Dashboard\n❌ Dedicated Account Manager\n\nIncludes a **14-day free trial** — no credit card needed!",
    chips: ['Start free trial', 'Starter plan', 'Enterprise plan', 'Contact sales'],
  },
  {
    id: 'enterprise',
    patterns: ['enterprise','large','custom','unlimited','crm','erp','api','sla','dedicated','white glove','onboarding','training'],
    response: "**Enterprise Plan — Custom Pricing**\n\nFor large businesses needing unlimited scale and dedicated support.\n\n✅ Unlimited WhatsApp Numbers\n✅ Unlimited Agent Seats\n✅ Custom Integrations (CRM, ERP)\n✅ Full API Access\n✅ 99.99% SLA Uptime guarantee\n✅ Dedicated Account Manager\n✅ On-site Training & Onboarding\n\nContact our sales team for a tailored quote.",
    chips: ['Contact sales', 'Growth plan', 'Free trial', 'Features'],
  },
  {
    id: 'free_trial',
    patterns: ['free trial','trial','free','try','demo','test','try it','try free','14 day','fourteen day','start free'],
    response: "Yes! We offer a **14-day free trial** on the Growth plan — no credit card required. 🎉\n\nYou get full access to:\n• 3 WhatsApp Numbers\n• 15 Agent Seats\n• Unlimited Chatbot Flows\n• Full Analytics Dashboard\n\nJust click **Buy Now** or **Book a Free Demo** to get started. Our team will have you live in under 5 minutes.",
    chips: ['Pricing plans', 'How it works', 'Contact us'],
  },
  {
    id: 'how_it_works',
    patterns: ['how it works','how does it work','setup','set up','get started','start','onboard','integrate','begin','kaise','start karna','install','connect'],
    response: "Getting started with Nexvox takes less than 5 minutes:\n\n**Step 1 — Connect Your Number** 🔗\nLink your WhatsApp Business API number through our guided setup. Works with new or existing business numbers.\n\n**Step 2 — Invite Your Team** 👥\nAdd agents, create departments & set up auto-assignment rules.\n\n**Step 3 — Start Serving Customers** 🚀\nGo live instantly. Use saved replies, run broadcasts & let your chatbot handle FAQs 24/7.",
    chips: ['Free trial', 'Pricing plans', 'Features', 'Contact us'],
  },
  {
    id: 'chatbot_feature',
    patterns: ['chatbot','bot','automation','automated','auto reply','autoreply','drag drop','visual editor','faq','no code','nocode','flow','flows'],
    response: "The Nexvox **Chatbot Builder** lets you automate conversations 24/7 — no coding needed.\n\n🛠️ Visual drag-and-drop flow editor\n📋 Automate FAQs, lead capture & order tracking\n⏰ Auto-reply outside business hours\n🔀 Smart routing to human agents when needed\n📈 Track chatbot performance in analytics\n\nStarter plan includes 5 flows. Growth & Enterprise get **unlimited flows**.",
    chips: ['Pricing plans', 'Free trial', 'Analytics'],
  },
  {
    id: 'broadcast',
    patterns: ['broadcast','campaign','bulk','mass message','bulk message','blast','send to many','marketing'],
    response: "Nexvox **Broadcast Campaigns** let you reach thousands of customers at once on WhatsApp.\n\n✉️ Send personalised messages at scale\n🖼️ Rich media support (images, videos, buttons)\n📊 Precise delivery & open rate analytics\n🎯 Segment contacts for targeted campaigns\n\nAvailable on all plans — Starter gets basic broadcasts, Growth & Enterprise get advanced campaign features.",
    chips: ['Pricing plans', 'Analytics', 'Free trial'],
  },
  {
    id: 'analytics',
    patterns: ['analytics','report','reports','dashboard','metrics','data','performance','roi','response time','resolution','export','csv'],
    response: "Nexvox **Analytics & Reports** give you full visibility into your team's performance:\n\n📊 Real-time dashboards\n⏱️ Response & resolution time tracking\n👤 Agent performance scores\n📢 Campaign ROI & delivery rates\n📁 Export everything to CSV\n\nBasic analytics available on Starter. **Full analytics dashboard** is included in Growth & Enterprise plans.",
    chips: ['Pricing plans', 'Features', 'Free trial'],
  },
  {
    id: 'inbox',
    patterns: ['inbox','conversations','messages','assign','tag','resolve','shared','team inbox','manage conversations'],
    response: "The **Unified Inbox** is the heart of Nexvox — it brings all your WhatsApp conversations from every number into one place.\n\n📥 All numbers in a single shared inbox\n🏷️ Assign conversations to specific agents\n🔖 Tag & categorise chats\n✅ Mark as resolved without switching tabs\n🔀 Auto-route to the right department\n\nAvailable on all plans.",
    chips: ['Team collaboration', 'Pricing plans', 'Free trial'],
  },
  {
    id: 'team',
    patterns: ['team','agents','agent','seats','department','departments','permission','permissions','role','routing','assign','staff','employees','members'],
    response: "Nexvox is built for teams of all sizes:\n\n👥 **Starter** — 3 agent seats\n👥 **Growth** — 15 agent seats + departments & smart routing\n👥 **Enterprise** — Unlimited agents + role-based permissions\n\nYou can create departments, set permissions per role, and configure auto-assignment rules so every conversation lands with the right person automatically.",
    chips: ['Pricing plans', 'Free trial', 'Enterprise plan'],
  },
  {
    id: 'availability',
    patterns: ['available','availability','country','pakistan','mena','region','where','location','support','language'],
    response: "Nexvox is currently live in **Pakistan 🇵🇰 and the MENA region** 🌍.\n\nOur pricing is in PKR and we're built specifically for Pakistani businesses, with local support. We support all official WhatsApp Business API numbers in supported regions.",
    chips: ['Pricing plans', 'Free trial', 'Contact us'],
  },
  {
    id: 'contact',
    patterns: ['contact','reach','talk','speak','sales','support','human','person','email','phone','whatsapp','call','demo','book'],
    response: "You can reach our team through:\n\n📋 **Book a Free Demo** — Click the 'Book Demo' button in the top navbar and fill out the form. We'll get back to you within a few hours.\n\n💬 **Chat with us** — Use the 'Contact Us' button on the homepage.\n\nOur team is available during Pakistan business hours and typically responds within 1–2 hours.",
    chips: ['Free trial', 'Pricing plans', 'How it works'],
  },
  {
    id: 'stats',
    patterns: ['stats','statistics','customers','businesses','how many','users','trusted','satisfaction','fast','response'],
    response: "Nexvox by the numbers:\n\n⚡ **3× faster** response time vs traditional support\n💬 **10,000+** conversations handled daily\n😊 **98%** customer satisfaction rate\n🏢 **500+** businesses trust Nexvox\n\nJoin the growing list of businesses transforming their WhatsApp support with Nexvox.",
    chips: ['Free trial', 'Pricing plans', 'Features'],
  },
  {
    id: 'comparison',
    patterns: ['compare','vs','versus','difference','better','why nexvox','why choose','alternative','competitor'],
    response: "Here's why businesses choose Nexvox:\n\n✅ No per-message fees — flat monthly pricing\n✅ Official WhatsApp Business API (not grey market)\n✅ Built for Pakistani businesses (PKR pricing, local support)\n✅ All-in-one: inbox + chatbot + broadcasts + analytics\n✅ Setup in under 5 minutes\n✅ 14-day free trial on Growth plan\n✅ 98% customer satisfaction rate",
    chips: ['Pricing plans', 'Free trial', 'Features', 'Contact us'],
  },
  {
    id: 'fallback',
    patterns: [],
    response: "I'm not sure I understood that — I'm best at answering questions about Nexvox's features, pricing, and how to get started. 😊\n\nTry one of the options below, or **book a free demo** and our team will answer everything personally.",
    chips: ['Features', 'Pricing plans', 'Free trial', 'Contact us'],
  },
];

const CHIP_ACTIONS = {
  'Features': 'features',
  'Pricing plans': 'pricing',
  'Pricing': 'pricing',
  'Free trial': 'free_trial',
  'Start free trial': 'free_trial',
  'How it works': 'how_it_works',
  'Starter plan': 'starter',
  'Starter plan details': 'starter',
  'Growth plan': 'growth',
  'Growth plan details': 'growth',
  'Enterprise plan': 'enterprise',
  'Contact us': 'contact',
  'Contact sales': 'contact',
  'Chatbot details': 'chatbot_feature',
  'Analytics': 'analytics',
  'Analytics details': 'analytics',
  'Team collaboration': 'team',
};

export default function Chatbot() {
  useEffect(() => {
    const btn      = document.getElementById('nxchat-btn');
    const win      = document.getElementById('nxchat-window');
    const msgs     = document.getElementById('nxchat-messages');
    const input    = document.getElementById('nxchat-input');
    const sendBtn  = document.getElementById('nxchat-send');
    const closeBtn = document.getElementById('nxchat-close-btn');
    const badge    = document.getElementById('nxchat-badge');
    if (!btn || !win || !msgs || !input || !sendBtn || !closeBtn || !badge) return;

    let isOpen = false;
    let typingEl = null;

    function timeStr() {
      const d = new Date();
      const h = d.getHours(), m = d.getMinutes();
      return (h % 12 || 12) + ':' + (m < 10 ? '0' : '') + m + ' ' + (h < 12 ? 'AM' : 'PM');
    }

    function escHtml(s) {
      return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    }

    function formatMsg(text) {
      return escHtml(text)
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/\n/g, '<br>');
    }

    function scrollToBottom() {
      requestAnimationFrame(() => { msgs.scrollTop = msgs.scrollHeight; });
    }

    function addUserMessage(text) {
      const wrap = document.createElement('div');
      wrap.className = 'nxmsg user';
      wrap.innerHTML = '<div class="nxmsg-bubble">' + escHtml(text) + '</div><div class="nxmsg-time">' + timeStr() + '</div>';
      msgs.appendChild(wrap);
      scrollToBottom();
    }

    function showTyping() {
      typingEl = document.createElement('div');
      typingEl.className = 'nxmsg bot';
      typingEl.innerHTML = '<div class="nxtyping-bubble"><span></span><span></span><span></span></div>';
      msgs.appendChild(typingEl);
      scrollToBottom();
    }

    function removeTyping() {
      if (typingEl && typingEl.parentNode) typingEl.parentNode.removeChild(typingEl);
      typingEl = null;
    }

    function showBotMessage(intentId) {
      const intent = KB.find(k => k.id === intentId);
      if (!intent) return;
      showTyping();
      const delay = 600 + Math.min(intent.response.length * 8, 1000);
      setTimeout(() => {
        removeTyping();
        const wrap = document.createElement('div');
        wrap.className = 'nxmsg bot';
        wrap.innerHTML = '<div class="nxmsg-bubble">' + formatMsg(intent.response) + '</div><div class="nxmsg-time">' + timeStr() + '</div>';
        msgs.appendChild(wrap);
        if (intent.chips && intent.chips.length) {
          const chipsEl = document.createElement('div');
          chipsEl.className = 'nxchips';
          intent.chips.forEach(chip => {
            const c = document.createElement('button');
            c.className = 'nxchip';
            c.textContent = chip;
            c.addEventListener('click', () => {
              chipsEl.style.display = 'none';
              handleUserInput(chip);
            });
            chipsEl.appendChild(c);
          });
          msgs.appendChild(chipsEl);
        }
        scrollToBottom();
      }, delay);
    }

    function matchIntent(text) {
      const lower = text.toLowerCase().trim();
      if (CHIP_ACTIONS[text]) return CHIP_ACTIONS[text];
      let best = null, bestScore = 0;
      for (let i = 0; i < KB.length - 1; i++) {
        let score = 0;
        KB[i].patterns.forEach(p => { if (lower.indexOf(p) !== -1) score += p.length; });
        if (score > bestScore) { bestScore = score; best = KB[i].id; }
      }
      return bestScore > 0 ? best : 'fallback';
    }

    function handleUserInput(text) {
      text = text.trim();
      if (!text) return;
      addUserMessage(text);
      input.value = '';
      sendBtn.disabled = true;
      const intentId = matchIntent(text);
      setTimeout(() => {
        showBotMessage(intentId);
        sendBtn.disabled = false;
      }, 80);
    }

    function toggleChat() {
      isOpen = !isOpen;
      btn.classList.toggle('open', isOpen);
      win.classList.toggle('open', isOpen);
      if (isOpen) {
        badge.classList.add('hidden');
        if (msgs.children.length === 0) {
          setTimeout(() => showBotMessage('greeting'), 400);
        }
        setTimeout(() => input.focus(), 350);
      }
    }

    const onBtnClick = () => toggleChat();
    const onClose = () => { isOpen = true; toggleChat(); };
    const onSend = () => handleUserInput(input.value);
    const onKeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); handleUserInput(input.value); } };
    const onInputChange = () => { sendBtn.disabled = input.value.trim().length === 0; };

    btn.addEventListener('click', onBtnClick);
    closeBtn.addEventListener('click', onClose);
    sendBtn.addEventListener('click', onSend);
    input.addEventListener('keydown', onKeydown);
    input.addEventListener('input', onInputChange);
    sendBtn.disabled = true;

    return () => {
      btn.removeEventListener('click', onBtnClick);
      closeBtn.removeEventListener('click', onClose);
      sendBtn.removeEventListener('click', onSend);
      input.removeEventListener('keydown', onKeydown);
      input.removeEventListener('input', onInputChange);
    };
  }, []);

  return (
    <>
      <div id="nxchat-btn" aria-label="Chat with us">
        <div id="nxchat-badge">1</div>
        <svg className="icon-open" width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" fill="#080808"/>
        </svg>
        <svg className="icon-close" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#080808" strokeWidth="2.5" strokeLinecap="round">
          <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </div>

      <div id="nxchat-window" role="dialog" aria-label="Nexvox Support Chat">
        <div id="nxchat-header">
          <div className="nxchat-avatar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.37 5.06L2 22l5.11-1.34A9.94 9.94 0 0012 22c5.52 0 10-4.48 10-10S17.52 2 12 2z" fill="#080808"/>
            </svg>
          </div>
          <div className="nxchat-header-info">
            <div className="nxchat-header-name">Nexvox Assistant</div>
            <div className="nxchat-header-status">● Online — replies instantly</div>
          </div>
          <button id="nxchat-close-btn" aria-label="Close chat">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
        <div id="nxchat-messages"></div>
        <div id="nxchat-input-row">
          <input id="nxchat-input" type="text" placeholder="Ask anything about Nexvox…" autoComplete="off" maxLength={200} />
          <button id="nxchat-send" aria-label="Send">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#080808" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </svg>
          </button>
        </div>
        <a id="nxchat-wa-btn" href="https://wa.me/923009446988" target="_blank" rel="noopener noreferrer">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.37 5.06L2 22l5.11-1.34A9.94 9.94 0 0012 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 18c-1.59 0-3.08-.43-4.36-1.18l-.31-.18-3.03.79.81-2.96-.2-.33A7.95 7.95 0 014 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8zm4.49-5.5c-.24-.12-1.44-.71-1.66-.79-.22-.08-.38-.12-.54.12-.16.24-.63.79-.77.95-.14.16-.28.18-.52.06-.24-.12-1.03-.38-1.96-1.21-.72-.65-1.21-1.45-1.35-1.7-.14-.24-.01-.37.1-.5.11-.11.24-.29.37-.44.12-.15.16-.25.24-.42.08-.16.04-.31-.02-.44-.06-.12-.54-1.31-.74-1.79-.2-.47-.4-.41-.54-.42l-.46-.01c-.16 0-.43.06-.66.31-.22.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.16 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.55.1.47-.07 1.44-.59 1.65-1.15.2-.57.2-1.05.14-1.15-.06-.1-.22-.16-.46-.28z"/>
          </svg>
          Contact on WhatsApp
        </a>
      </div>
    </>
  );
}
