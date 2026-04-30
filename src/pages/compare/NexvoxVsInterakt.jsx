import CompareTemplate from './CompareTemplate';

const TABLE = [
  { feature: 'Multi-agent inbox',            nexvox: true,        them: true },
  { feature: 'Works without Shopify',        nexvox: true,        them: false },
  { feature: 'No-code chatbot builder',      nexvox: true,        them: 'Basic' },
  { feature: 'Smart auto-assign',            nexvox: true,        them: false },
  { feature: 'Broadcast campaigns',          nexvox: true,        them: true },
  { feature: 'AI automation',                nexvox: true,        them: false },
  { feature: 'Agent analytics',              nexvox: true,        them: 'Limited' },
  { feature: 'Starting price',               nexvox: '$29/mo',    them: '$15/mo' },
  { feature: 'Industry agnostic',            nexvox: true,        them: false },
];

const POINTS = [
  {
    icon: 'globe',
    title: 'Not just for e-commerce',
    body: 'Interakt is tightly built around Shopify and WooCommerce. Nexvox works for any industry — healthcare, education, finance, logistics, or retail.',
  },
  {
    icon: 'cycle',
    title: 'Full conversation lifecycle',
    body: 'From the first message to resolution and follow-up, Nexvox manages the entire support journey. Interakt focuses on order notifications, not support workflows.',
  },
  {
    icon: 'robot',
    title: 'Automation that actually works',
    body: 'Nexvox\'s no-code automation handles routing, escalation, out-of-hours replies, and keyword triggers — capabilities Interakt simply doesn\'t offer.',
  },
];

function Illustration() {
  const industries = [
    { name: 'Retail / E-comm', nx: true, ik: true },
    { name: 'Healthcare', nx: true, ik: false },
    { name: 'Education', nx: true, ik: false },
    { name: 'Logistics', nx: true, ik: false },
    { name: 'Finance', nx: true, ik: false },
  ];
  return (
    <>
      <style>{`
        @keyframes indIn     { from { opacity:0; transform:translateX(-12px); } to { opacity:1; transform:translateX(0); } }
        @keyframes indScan   { 0%,100% { background:rgba(255,255,255,0.02); border-color:rgba(255,255,255,0.06); } 50% { background:rgba(37,211,102,0.04); border-color:rgba(37,211,102,0.14); } }
        .ind-row { animation: indIn 0.4s ease both, indScan 3.5s ease-in-out infinite; }
      `}</style>
      <p style={{ fontFamily:"'Space Grotesk', sans-serif", fontSize:'0.72rem', fontWeight:600, color:'#555', textTransform:'uppercase', letterSpacing:'0.1em', textAlign:'center', marginBottom:'24px' }}>Industries supported</p>
      <div style={{ display:'flex', flexDirection:'column', gap:'8px' }}>
        {industries.map((ind, i) => (
          <div key={i} className="ind-row" style={{ display:'grid', gridTemplateColumns:'1fr auto auto', alignItems:'center', gap:'16px', padding:'10px 16px', background:'rgba(255,255,255,0.02)', border:'1px solid rgba(255,255,255,0.06)', borderRadius:'8px', animationDelay: `${0.15 + i * 0.1}s` }}>
            <span style={{ fontSize:'0.85rem', color:'#ccc', fontFamily:"'DM Sans', sans-serif" }}>{ind.name}</span>
            <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'2px', width:'68px' }}>
              <span style={{ fontSize:'0.58rem', color:'#25D366', fontWeight:700, fontFamily:"'Space Grotesk', sans-serif" }}>Nexvox</span>
              <span style={{ fontSize:'0.8rem' }}>{ind.nx ? '✅' : '❌'}</span>
            </div>
            <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'2px', width:'68px' }}>
              <span style={{ fontSize:'0.58rem', color:'#666', fontWeight:700, fontFamily:"'Space Grotesk', sans-serif" }}>Interakt</span>
              <span style={{ fontSize:'0.8rem' }}>{ind.ik ? '✅' : '❌'}</span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default function NexvoxVsInterakt() {
  return (
    <CompareTemplate
      competitor="Interakt"
      tagline="Any business. Any industry. Nexvox handles WhatsApp support for teams everywhere."
      subtitle="Interakt is a solid e-commerce tool. But if you're not on Shopify, or you need proper support workflows, Nexvox is the right fit."
      table={TABLE}
      points={POINTS}
      Illustration={Illustration}
    />
  );
}
