import CompareTemplate from './CompareTemplate';

const TABLE = [
  { feature: 'No coding required',           nexvox: true,        them: false },
  { feature: 'Built-in team inbox',          nexvox: true,        them: false },
  { feature: 'No-code chatbot builder',      nexvox: true,        them: false },
  { feature: 'Broadcast campaigns',          nexvox: true,        them: false },
  { feature: 'Agent analytics dashboard',    nexvox: true,        them: false },
  { feature: 'Smart auto-assign',            nexvox: true,        them: false },
  { feature: 'Setup time',                   nexvox: 'Minutes',   them: 'Months' },
  { feature: 'Who operates it',              nexvox: 'Your team', them: 'Developers' },
  { feature: 'Starting price',               nexvox: '$29/mo',    them: 'Usage + Dev cost' },
];

const POINTS = [
  {
    icon: 'tool',
    title: 'Zero developers needed',
    body: 'Twilio is an API — you buy raw messaging infrastructure and build everything yourself. Nexvox is a complete, ready-to-use platform your support team operates from day one.',
  },
  {
    icon: 'clock',
    title: 'Minutes vs months',
    body: 'A Twilio-based WhatsApp solution takes months of development and ongoing maintenance. Nexvox connects in minutes and updates automatically — no engineers, no downtime.',
  },
  {
    icon: 'price',
    title: 'Predictable flat pricing',
    body: 'Twilio charges per API call, per message, plus developer salaries. Nexvox is a flat monthly fee — no surprise bills, no infrastructure overhead.',
  },
];

function Illustration() {
  const nxSteps = ['Sign up', 'Connect number', 'Invite team', 'Go live'];
  const twSteps = ['Hire developer', 'API integration', 'Build inbox UI', 'Build chatbot', 'QA & testing', 'Deploy', 'Maintain'];

  return (
    <>
      <style>{`
        @keyframes stepAppear  { from { opacity:0; transform:scale(0.8); } to { opacity:1; transform:scale(1); } }
        @keyframes nxStepPulse { 0%,100% { box-shadow:0 0 0 0 rgba(37,211,102,0); } 50% { box-shadow:0 0 0 4px rgba(37,211,102,0.25); } }
        @keyframes nxRowGlow   { 0%,100% { background:rgba(37,211,102,0.06); border-color:rgba(37,211,102,0.18); } 50% { background:rgba(37,211,102,0.12); border-color:rgba(37,211,102,0.35); } }
        .nx-step { animation: stepAppear 0.35s ease both, nxRowGlow 3s ease-in-out 1s infinite; }
        .nx-step-num { animation: nxStepPulse 2.4s ease-in-out infinite; }
        .tw-step { animation: stepAppear 0.35s ease both; }
      `}</style>
      <p style={{ fontFamily:"'Space Grotesk', sans-serif", fontSize:'0.72rem', fontWeight:600, color:'#555', textTransform:'uppercase', letterSpacing:'0.1em', textAlign:'center', marginBottom:'28px' }}>Steps to go live</p>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'24px' }}>
        {/* Nexvox */}
        <div>
          <p style={{ fontFamily:"'Space Grotesk', sans-serif", fontSize:'0.75rem', fontWeight:700, color:'#25D366', marginBottom:'12px', textAlign:'center' }}>Nexvox — {nxSteps.length} steps</p>
          <div style={{ display:'flex', flexDirection:'column', gap:'8px' }}>
            {nxSteps.map((s, i) => (
              <div key={i} className="nx-step" style={{ display:'flex', alignItems:'center', gap:'10px', padding:'8px 12px', background:'rgba(37,211,102,0.06)', border:'1px solid rgba(37,211,102,0.18)', borderRadius:'8px', animationDelay: `${0.1 + i * 0.08}s` }}>
                <span className="nx-step-num" style={{ width:'20px', height:'20px', borderRadius:'50%', background:'#25D366', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.6rem', fontWeight:700, color:'#080808', flexShrink:0, animationDelay: `${i * 0.6}s` }}>{i + 1}</span>
                <span style={{ fontSize:'0.8rem', color:'#ccc', fontFamily:"'DM Sans', sans-serif" }}>{s}</span>
              </div>
            ))}
          </div>
        </div>
        {/* Twilio */}
        <div>
          <p style={{ fontFamily:"'Space Grotesk', sans-serif", fontSize:'0.75rem', fontWeight:700, color:'#666', marginBottom:'12px', textAlign:'center' }}>Twilio — {twSteps.length} steps</p>
          <div style={{ display:'flex', flexDirection:'column', gap:'8px' }}>
            {twSteps.map((s, i) => (
              <div key={i} className="tw-step" style={{ display:'flex', alignItems:'center', gap:'10px', padding:'8px 12px', background:'rgba(255,255,255,0.02)', border:'1px solid rgba(255,255,255,0.06)', borderRadius:'8px', animationDelay: `${0.1 + i * 0.08}s` }}>
                <span style={{ width:'20px', height:'20px', borderRadius:'50%', background:'rgba(255,255,255,0.08)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.6rem', fontWeight:700, color:'#555', flexShrink:0 }}>{i + 1}</span>
                <span style={{ fontSize:'0.8rem', color:'#555', fontFamily:"'DM Sans', sans-serif" }}>{s}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default function NexvoxVsTwilio() {
  return (
    <CompareTemplate
      competitor="Twilio"
      tagline="Nexvox is the complete WhatsApp platform your team uses today — no engineers, no API, no months of development."
      subtitle="Twilio gives you API access. Nexvox gives you a complete WhatsApp support platform. They're not the same category."
      table={TABLE}
      points={POINTS}
      Illustration={Illustration}
    />
  );
}
