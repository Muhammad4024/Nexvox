import CompareTemplate from './CompareTemplate';

const TABLE = [
  { feature: 'WhatsApp-first design',        nexvox: true,        them: false },
  { feature: 'Multi-agent inbox',            nexvox: true,        them: true },
  { feature: 'No-code setup',                nexvox: true,        them: false },
  { feature: 'Chatbot builder',              nexvox: true,        them: true },
  { feature: 'Broadcast campaigns',          nexvox: true,        them: true },
  { feature: 'AI automation',                nexvox: true,        them: 'Enterprise only' },
  { feature: 'Setup time',                   nexvox: 'Minutes',   them: 'Weeks' },
  { feature: 'Starting price',               nexvox: '$29/mo',    them: '$79/mo' },
  { feature: 'Built for support teams',      nexvox: true,        them: false },
];

const POINTS = [
  {
    icon: 'target',
    title: 'Built for WhatsApp, not everything',
    body: 'Respond.io supports 10+ channels which sounds good until you realise complexity soars. Nexvox is WhatsApp-first and does it better than any multi-channel tool.',
  },
  {
    icon: 'speed',
    title: 'Ready in minutes, not weeks',
    body: 'Respond.io requires technical configuration and often a dedicated onboarding specialist. Nexvox is plug-and-play — support teams set it up themselves.',
  },
  {
    icon: 'trending',
    title: 'Fraction of the cost',
    body: 'Respond.io starts at $79/month and charges more for features that are included in every Nexvox plan. Stop paying for complexity you don\'t need.',
  },
];

function Illustration() {
  const steps = [
    { label: 'Connect number', nx: '2 min', ri: '2 hrs' },
    { label: 'Configure inbox', nx: '5 min', ri: '1 day' },
    { label: 'Launch chatbot', nx: '10 min', ri: '3 days' },
  ];
  return (
    <>
      <style>{`
        @keyframes rowSlide  { from { opacity:0; transform:translateX(-16px); } to { opacity:1; transform:translateX(0); } }
        @keyframes nxCellGlow { 0%,100% { background:rgba(37,211,102,0); } 50% { background:rgba(37,211,102,0.08); } }
        .cmp-row { animation: rowSlide 0.5s ease both; }
        .nx-time-cell { animation: rowSlide 0.5s ease both, nxCellGlow 2.6s ease-in-out 1.2s infinite; }
      `}</style>
      <p style={{ fontFamily:"'Space Grotesk', sans-serif", fontSize:'0.72rem', fontWeight:600, color:'#555', textTransform:'uppercase', letterSpacing:'0.1em', textAlign:'center', marginBottom:'24px' }}>Time to go live</p>
      <div style={{ display:'grid', gridTemplateColumns:'1fr auto auto', gap:'0', border:'1px solid rgba(255,255,255,0.07)', borderRadius:'12px', overflow:'hidden' }}>
        <div style={{ padding:'12px 16px', background:'rgba(255,255,255,0.03)', fontSize:'0.72rem', fontWeight:600, color:'#555', fontFamily:"'Space Grotesk', sans-serif", textTransform:'uppercase', letterSpacing:'0.06em' }}>Step</div>
        <div style={{ padding:'12px 20px', background:'rgba(37,211,102,0.08)', fontSize:'0.72rem', fontWeight:700, color:'#25D366', fontFamily:"'Space Grotesk', sans-serif", textAlign:'center', borderLeft:'1px solid rgba(255,255,255,0.06)' }}>Nexvox</div>
        <div style={{ padding:'12px 20px', background:'rgba(255,255,255,0.02)', fontSize:'0.72rem', fontWeight:700, color:'#777', fontFamily:"'Space Grotesk', sans-serif", textAlign:'center', borderLeft:'1px solid rgba(255,255,255,0.06)' }}>Respond.io</div>
        {steps.map((s, i) => (
          <>
            <div key={`l${i}`} className="cmp-row" style={{ padding:'14px 16px', borderTop:'1px solid rgba(255,255,255,0.05)', fontSize:'0.85rem', color:'#ccc', fontFamily:"'DM Sans', sans-serif", animationDelay: `${0.2 + i * 0.15}s` }}>{s.label}</div>
            <div key={`n${i}`} className="nx-time-cell" style={{ padding:'14px 20px', borderTop:'1px solid rgba(255,255,255,0.05)', borderLeft:'1px solid rgba(255,255,255,0.06)', fontSize:'0.85rem', fontWeight:600, color:'#25D366', fontFamily:"'Space Grotesk', sans-serif", textAlign:'center', animationDelay: `${0.2 + i * 0.15}s` }}>{s.nx}</div>
            <div key={`r${i}`} className="cmp-row" style={{ padding:'14px 20px', borderTop:'1px solid rgba(255,255,255,0.05)', borderLeft:'1px solid rgba(255,255,255,0.06)', fontSize:'0.85rem', color:'#555', fontFamily:"'Space Grotesk', sans-serif", textAlign:'center', animationDelay: `${0.2 + i * 0.15}s` }}>{s.ri}</div>
          </>
        ))}
      </div>
    </>
  );
}

export default function NexvoxVsRespondIo() {
  return (
    <CompareTemplate
      competitor="Respond.io"
      tagline="Nexvox is WhatsApp-first, team-ready, and up in minutes — not weeks."
      subtitle="Respond.io handles many channels but becomes complex fast. Nexvox is purpose-built for WhatsApp support teams who want power without the overhead."
      table={TABLE}
      points={POINTS}
      Illustration={Illustration}
    />
  );
}
