export default function CtaBanner() {
  return (
    <section id="cta-banner">
      <div className="aurora-blob aurora-blob-1"></div>
      <div className="aurora-blob aurora-blob-2"></div>
      <div className="cta-banner-inner reveal">
        <span className="section-label" style={{display:'block',textAlign:'center',marginBottom:'20px'}}>Ready to transform your support?</span>
        <h2 className="cta-banner-title">Stop managing WhatsApp<br />in a <span style={{color:'#25D366',textShadow:'0 0 30px rgba(37,211,102,0.4)'}}>spreadsheet</span></h2>
        <p className="cta-banner-sub">Join 500+ businesses already using Nexvox to deliver faster, smarter, and more personal WhatsApp support at scale.</p>
        <div className="cta-form">
          <input type="email" className="cta-input" placeholder="Enter your work email" />
          <button className="cta-submit magnetic-btn">Book a Free Demo</button>
        </div>
        <p style={{fontSize:'0.75rem',color:'#333',marginTop:'16px'}}>No credit card required · Setup in under 10 minutes · Cancel anytime</p>
      </div>
    </section>
  );
}
