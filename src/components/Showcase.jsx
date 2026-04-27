export default function Showcase() {
  return (
    <>
      <section id="showcase">
        <div className="showcase-inner">
          <div className="showcase-header reveal">
            <span className="section-label">Product Tour</span>
            <h2 className="section-title">A workspace built for<br />WhatsApp-first teams</h2>
            <p className="section-sub" style={{margin:'0 auto'}}>Every pixel is designed to help agents move faster and managers stay on top of the entire operation.</p>
          </div>

          <div style={{position:'relative', marginTop:'64px'}}>
            <div className="dashboard-mockup reveal">
              <div className="dashboard-titlebar">
                <div className="dash-dot r"></div>
                <div className="dash-dot y"></div>
                <div className="dash-dot g"></div>
                <div className="dash-url-bar">app.nexvox.io/inbox</div>
              </div>
              <div className="dashboard-layout" style={{position:'relative'}}>
                {/* Sidebar */}
                <div className="dash-sidebar">
                  <div className="dash-logo">
                    <div className="dash-logo-icon">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="#080808"><path d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.37 5.06L2 22l5.11-1.34A9.94 9.94 0 0012 22c5.52 0 10-4.48 10-10S17.52 2 12 2z"/></svg>
                    </div>
                    Nexvox
                  </div>
                  <div className="nav-section-label">Main</div>
                  <div className="dash-nav-item active">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
                    Inbox
                    <span className="dash-nav-badge">24</span>
                  </div>
                  <div className="dash-nav-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07"/></svg>
                    Broadcasts
                  </div>
                  <div className="dash-nav-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/></svg>
                    Chatbots
                  </div>
                  <div className="dash-nav-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
                    Contacts
                  </div>
                  <div className="dash-nav-spacer"></div>
                  <div className="nav-section-label">Analytics</div>
                  <div className="dash-nav-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
                    Reports
                  </div>
                  <div className="dash-nav-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                    Automations
                  </div>
                </div>

                {/* Main Panel */}
                <div className="dash-main">
                  <div className="dash-main-header">
                    <div>
                      <div className="dash-main-title">All Conversations</div>
                      <div className="dash-main-sub">24 open · 6 assigned to you</div>
                    </div>
                    <div style={{marginLeft:'auto',display:'flex',gap:'6px'}}>
                      <div style={{background:'rgba(37,211,102,0.1)',border:'1px solid rgba(37,211,102,0.2)',borderRadius:'6px',padding:'4px 8px',fontSize:'0.68rem',color:'#25D366'}}>+ Assign</div>
                      <div style={{background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:'6px',padding:'4px 8px',fontSize:'0.68rem',color:'#555'}}>Filter</div>
                    </div>
                  </div>
                  <div className="dash-filter-tabs">
                    <div className="dash-tab active">All (24)</div>
                    <div className="dash-tab">Mine (6)</div>
                    <div className="dash-tab">Unassigned (8)</div>
                    <div className="dash-tab">Resolved</div>
                  </div>
                  <div className="dash-convo-list">
                    <div className="dash-convo-item">
                      <div className="dash-convo-avatar" style={{background:'linear-gradient(135deg,#25D366,#128C7E)',color:'#fff'}}>AK</div>
                      <div className="dash-convo-body">
                        <div className="dash-convo-name">Ayesha Khan · +92 300 1234567</div>
                        <div className="dash-convo-msg">My order hasn&apos;t arrived yet, I need it urgently!</div>
                      </div>
                      <span className="dash-convo-tag tag-urgent">Urgent</span>
                    </div>
                    <div className="dash-convo-item">
                      <div className="dash-convo-avatar" style={{background:'linear-gradient(135deg,#3B82F6,#8B5CF6)',color:'#fff'}}>MR</div>
                      <div className="dash-convo-body">
                        <div className="dash-convo-name">Muhammad Raza · +92 321 9876543</div>
                        <div className="dash-convo-msg">Hi, I&apos;d like to request a refund for order #8821</div>
                      </div>
                      <span className="dash-convo-tag tag-billing">Billing</span>
                    </div>
                    <div className="dash-convo-item">
                      <div className="dash-convo-avatar" style={{background:'linear-gradient(135deg,#F59E0B,#EF4444)',color:'#fff'}}>SB</div>
                      <div className="dash-convo-body">
                        <div className="dash-convo-name">Sara Baig · +92 333 5551234</div>
                        <div className="dash-convo-msg">Thanks so much! Great service, will order again</div>
                      </div>
                      <span className="dash-convo-tag tag-support">Support</span>
                    </div>
                    <div className="dash-convo-item">
                      <div className="dash-convo-avatar" style={{background:'linear-gradient(135deg,#8B5CF6,#EC4899)',color:'#fff'}}>FA</div>
                      <div className="dash-convo-body">
                        <div className="dash-convo-name">Farhan Ali · +92 345 6789012</div>
                        <div className="dash-convo-msg">What are your business hours? Do you deliver on weekends?</div>
                      </div>
                      <span className="dash-convo-tag tag-sales">Sales</span>
                    </div>
                    <div className="dash-convo-item">
                      <div className="dash-convo-avatar" style={{background:'linear-gradient(135deg,#10B981,#06B6D4)',color:'#fff'}}>ZA</div>
                      <div className="dash-convo-body">
                        <div className="dash-convo-name">Zara Ahmed · +92 312 4455667</div>
                        <div className="dash-convo-msg">Can you track my shipment? No. TRK-2024-00912</div>
                      </div>
                      <span className="dash-convo-tag tag-support">Support</span>
                    </div>
                  </div>
                  <div className="dash-user">
                    <div className="dash-user-avatar">JM</div>
                    <div className="dash-user-info">
                      <div className="dash-user-name">Junaid M.</div>
                      <div className="dash-user-role">Support Agent</div>
                    </div>
                  </div>
                </div>

                {/* Right Panel */}
                <div className="dash-right">
                  <div className="dash-right-section">
                    <div className="dash-right-title">Customer Info</div>
                    <div className="customer-card">
                      <div className="customer-name">Ayesha Khan</div>
                      <div className="customer-phone">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#25D366" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07"/></svg>
                        +92 300 1234567
                      </div>
                      <div className="customer-tags">
                        <span className="customer-tag">VIP Customer</span>
                        <span className="customer-tag">Lahore</span>
                        <span className="customer-tag">Repeat Buyer</span>
                      </div>
                    </div>
                  </div>
                  <div className="dash-right-section">
                    <div className="dash-right-title">Today&apos;s Stats</div>
                    <div className="dash-stat-grid">
                      <div className="dash-mini-stat">
                        <div className="dash-mini-stat-val">47</div>
                        <div className="dash-mini-stat-label">Resolved</div>
                        <div className="dash-mini-stat-change">↑ 12%</div>
                      </div>
                      <div className="dash-mini-stat">
                        <div className="dash-mini-stat-val">1.8m</div>
                        <div className="dash-mini-stat-label">Avg. Response</div>
                        <div className="dash-mini-stat-change">↓ 20%</div>
                      </div>
                      <div className="dash-mini-stat">
                        <div className="dash-mini-stat-val">98%</div>
                        <div className="dash-mini-stat-label">CSAT Score</div>
                        <div className="dash-mini-stat-change">↑ 3%</div>
                      </div>
                      <div className="dash-mini-stat">
                        <div className="dash-mini-stat-val">8</div>
                        <div className="dash-mini-stat-label">Active Agents</div>
                        <div className="dash-mini-stat-change">Online now</div>
                      </div>
                    </div>
                  </div>
                  <div className="dash-right-section">
                    <div className="dash-right-title">Quick Actions</div>
                    <div style={{display:'flex',flexDirection:'column',gap:'6px'}}>
                      <div style={{background:'rgba(37,211,102,0.08)',border:'1px solid rgba(37,211,102,0.15)',borderRadius:'7px',padding:'7px 10px',fontSize:'0.68rem',color:'#25D366',display:'flex',alignItems:'center',gap:'6px'}}>
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5"/></svg>
                        Assign to Agent
                      </div>
                      <div style={{background:'rgba(255,255,255,0.03)',border:'1px solid rgba(255,255,255,0.07)',borderRadius:'7px',padding:'7px 10px',fontSize:'0.68rem',color:'#555',display:'flex',alignItems:'center',gap:'6px'}}>
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/></svg>
                        Add Note
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating callout labels */}
            <div className="callout" style={{top:'-14px', left:'28%'}}>
              <div className="callout-text">Smart conversation routing</div>
              <svg width="40" height="30" style={{overflow:'visible'}}>
                <path className="callout-line" d="M0,15 Q20,0 40,20"/>
              </svg>
              <div className="callout-dot"></div>
            </div>
            <div className="callout" style={{top:'120px', right:'0px'}}>
              <div className="callout-dot"></div>
              <svg width="40" height="20" style={{overflow:'visible'}}>
                <path className="callout-line" d="M0,10 Q20,0 40,10"/>
              </svg>
              <div className="callout-text">Live CSAT metrics</div>
            </div>
            <div className="callout" style={{bottom:'60px', left:'0px'}}>
              <div className="callout-text">Agent status tracking</div>
              <svg width="40" height="20" style={{overflow:'visible'}}>
                <path className="callout-line" d="M0,10 Q20,20 40,10"/>
              </svg>
              <div className="callout-dot"></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
