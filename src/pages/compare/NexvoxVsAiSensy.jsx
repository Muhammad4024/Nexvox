import CompareTemplate from './CompareTemplate';

const TABLE = [
  { feature: 'Multi-agent shared inbox',     nexvox: true,     them: false },
  { feature: 'Broadcast campaigns',          nexvox: true,     them: true },
  { feature: 'Two-way live chat',            nexvox: true,     them: 'Limited' },
  { feature: 'No-code chatbot builder',      nexvox: true,     them: true },
  { feature: 'Smart auto-assign',            nexvox: true,     them: false },
  { feature: 'Agent performance analytics',  nexvox: true,     them: false },
  { feature: 'AI automation',                nexvox: true,     them: false },
  { feature: 'Starting price',               nexvox: '$29/mo', them: '$19/mo' },
  { feature: 'Support-team focus',           nexvox: true,     them: false },
];

const POINTS = [
  {
    icon: 'chat',
    title: 'Real support, not just broadcasts',
    body: 'AiSensy is built around sending bulk messages. Nexvox adds a full two-way support inbox so your team can actually handle the replies that come in.',
  },
  {
    icon: 'users',
    title: 'True multi-agent collaboration',
    body: 'AiSensy lacks a proper shared inbox for teams. With Nexvox, multiple agents work the same number simultaneously with auto-assignment and ownership tracking.',
  },
  {
    icon: 'chart',
    title: 'Agent-level analytics',
    body: 'Know which agent resolves fastest, who handles the most chats, and where your team is bottlenecking — data AiSensy simply doesn\'t provide.',
  },
];

function Illustration() {
  const flows = [
    { icon: '📢', label: 'Broadcast sent', nx: true, ai: true, delay: '0.2s' },
    { icon: 'chat', label: 'Customer replies', nx: true, ai: true, delay: '0.4s' },
    { icon: '🧑‍💼', label: 'Agent assigned', nx: true, ai: false, delay: '0.6s' },
    { icon: '✅', label: 'Issue resolved', nx: true, ai: false, delay: '0.8s' },
  ];
  return (
    <>
      <style>{`
        @keyframes flowIn     { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }
        @keyframes flowRowGlow { 0%,100% { background:rgba(255,255,255,0.02); border-color:rgba(255,255,255,0.06); } 50% { background:rgba(37,211,102,0.05); border-color:rgba(37,211,102,0.15); } }
        @keyframes pulse2     { 0%,100%{transform:scale(1);} 50%{transform:scale(1.18);} }
        .cmp-flow { animation: flowIn 0.45s ease both; }
        .cmp-flow-live { animation: flowIn 0.45s ease both, flowRowGlow 2.8s ease-in-out infinite; }
        .cmp-dot-live { animation: pulse2 1.4s ease-in-out infinite; }
      `}</style>
      <p style={{ fontFamily:"'Space Grotesk', sans-serif", fontSize:'0.72rem', fontWeight:600, color:'#555', textTransform:'uppercase', letterSpacing:'0.1em', textAlign:'center', marginBottom:'24px' }}>What happens after a broadcast</p>
      <div style={{ display:'flex', flexDirection:'column', gap:'10px' }}>
        {flows.map((f, i) => (
          <div key={i} className={f.nx && !f.ai ? 'cmp-flow-live' : 'cmp-flow'} style={{ display:'grid', gridTemplateColumns:'32px 1fr auto auto', alignItems:'center', gap:'12px', padding:'12px 16px', background:'rgba(255,255,255,0.02)', border:'1px solid rgba(255,255,255,0.06)', borderRadius:'10px', animationDelay: f.delay }}>
            <span style={{ fontSize:'1.1rem' }}>{f.icon}</span>
            <span style={{ fontSize:'0.85rem', color:'#ccc', fontFamily:"'DM Sans', sans-serif" }}>{f.label}</span>
            <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'2px', width:'70px' }}>
              <span style={{ fontSize:'0.6rem', color:'#25D366', fontFamily:"'Space Grotesk', sans-serif", fontWeight:600 }}>Nexvox</span>
              {f.nx ? <div className={i >= 2 ? 'cmp-dot-live' : ''} style={{ width:'10px', height:'10px', borderRadius:'50%', background:'#25D366' }} /> : <div style={{ width:'10px', height:'10px', borderRadius:'50%', background:'rgba(255,255,255,0.1)' }} />}
            </div>
            <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'2px', width:'70px' }}>
              <span style={{ fontSize:'0.6rem', color:'#666', fontFamily:"'Space Grotesk', sans-serif", fontWeight:600 }}>AiSensy</span>
              {f.ai ? <div style={{ width:'10px', height:'10px', borderRadius:'50%', background:'#25D366' }} /> : <div style={{ width:'10px', height:'10px', borderRadius:'50%', background:'rgba(255,255,255,0.08)' }} />}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default function NexvoxVsAiSensy() {
  return (
    <CompareTemplate
      competitor="AiSensy"
      tagline="Nexvox handles the full conversation — from broadcast to resolution — in one platform."
      subtitle="AiSensy excels at sending broadcasts. But when customers reply, you need a real support inbox. That's where Nexvox picks up."
      table={TABLE}
      points={POINTS}
      Illustration={Illustration}
    />
  );
}
