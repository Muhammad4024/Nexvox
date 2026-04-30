import CompareTemplate from './CompareTemplate';

const TABLE = [
  { feature: 'Multi-agent shared inbox',     nexvox: true,     them: true },
  { feature: 'No-code chatbot builder',      nexvox: true,     them: false },
  { feature: 'Smart auto-assign rules',      nexvox: true,     them: false },
  { feature: 'Broadcast campaigns',          nexvox: true,     them: true },
  { feature: 'Real-time analytics',          nexvox: true,     them: true },
  { feature: 'AI automation',                nexvox: true,     them: false },
  { feature: 'Starting price',               nexvox: '$29/mo', them: '$49/mo' },
  { feature: 'Setup time',                   nexvox: 'Minutes',them: 'Days' },
  { feature: 'Dedicated support',            nexvox: true,     them: 'Paid add-on' },
];

const POINTS = [
  {
    icon: 'price',
    title: 'More value, lower price',
    body: 'Nexvox starts at $29/month and includes features Wati charges as expensive add-ons. You get the full platform from day one.',
  },
  {
    icon: 'robot',
    title: 'Chatbot builder included',
    body: 'Build no-code conversation flows that handle FAQs, route leads, and escalate tickets — all without touching a developer.',
  },
  {
    icon: 'speed',
    title: 'Up and running in minutes',
    body: 'Wati can take days to configure. Nexvox is designed for support teams, not engineers — connect your number and start.',
  },
];

const BARS = [
  { label: 'Nexvox', price: '$29', height: 90,  color: '#25D366', delay: '0.2s' },
  { label: 'Wati',   price: '$49', height: 145, color: '#555',    delay: '0.4s' },
];

function Illustration() {
  return (
    <>
      <style>{`
        @keyframes barRise    { from { transform: scaleY(0); } to { transform: scaleY(1); } }
        @keyframes labelPop   { from { opacity:0; transform:translateY(6px); } to { opacity:1; transform:translateY(0); } }
        @keyframes nxBarPulse { 0%,100% { box-shadow: 0 0 0 0 rgba(37,211,102,0); } 60% { box-shadow: 0 0 18px 4px rgba(37,211,102,0.18); } }
        .wati-bar  { transform-origin: bottom; animation: barRise 0.7s cubic-bezier(0.2,0,0.2,1) both; }
        .wati-lbl  { animation: labelPop 0.5s ease both; }
        .nx-bar-pulse { animation: barRise 0.7s cubic-bezier(0.2,0,0.2,1) both, nxBarPulse 2.8s ease-in-out 1s infinite; }
      `}</style>

      <p style={{ fontFamily:"'Space Grotesk', sans-serif", fontSize:'0.72rem', fontWeight:600, color:'#555', textTransform:'uppercase', letterSpacing:'0.1em', textAlign:'center', marginBottom:'20px' }}>
        Pricing comparison — monthly plan
      </p>

      {/* Price labels — separate row above bars */}
      <div style={{ display:'flex', justifyContent:'center', gap:'56px', marginBottom:'10px' }}>
        {BARS.map((b, i) => (
          <span key={i} className="wati-lbl" style={{ width:'64px', textAlign:'center', fontFamily:"'Space Grotesk', sans-serif", fontSize:'1.1rem', fontWeight:700, color: i === 0 ? '#25D366' : '#666', animationDelay: b.delay }}>
            {b.price}
          </span>
        ))}
      </div>

      {/* Bars only — fixed height container, aligned to bottom */}
      <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'center', gap:'56px', height:'150px' }}>
        {BARS.map((b, i) => (
          <div
            key={i}
            className={i === 0 ? 'nx-bar-pulse' : 'wati-bar'}
            style={{
              width:'64px',
              height: b.height + 'px',
              background: i === 0 ? 'rgba(37,211,102,0.22)' : 'rgba(255,255,255,0.06)',
              border: i === 0 ? '1.5px solid rgba(37,211,102,0.45)' : '1.5px solid rgba(255,255,255,0.12)',
              borderRadius:'8px 8px 0 0',
              animationDelay: b.delay,
            }}
          />
        ))}
      </div>

      {/* Name labels — separate row below bars */}
      <div style={{ display:'flex', justifyContent:'center', gap:'56px', marginTop:'10px', marginBottom:'24px' }}>
        {BARS.map((b, i) => (
          <span key={i} className="wati-lbl" style={{ width:'64px', textAlign:'center', fontFamily:"'Space Grotesk', sans-serif", fontSize:'0.8rem', fontWeight:600, color:'#888', animationDelay: b.delay }}>
            {b.label}
          </span>
        ))}
      </div>

      <p style={{ textAlign:'center', fontSize:'0.8rem', color:'#555', fontFamily:"'DM Sans', sans-serif" }}>
        Nexvox gives you more features at 40% lower cost.
      </p>
    </>
  );
}

export default function NexvoxVsWati() {
  return (
    <CompareTemplate
      competitor="Wati"
      tagline="Get the full Nexvox platform — multi-agent inbox, chatbot builder, and broadcasts — starting at $29/month."
      subtitle="Wati is popular but pricey and limited on automation. See why growing support teams are switching to Nexvox."
      table={TABLE}
      points={POINTS}
      Illustration={Illustration}
    />
  );
}
