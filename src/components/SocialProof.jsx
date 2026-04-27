const BRANDS = [
  'Daraz Pakistan','Khaadi','EasyPaisa','Foodpanda PK','Gul Ahmed',
  'Sapphire Retail','Careem Pakistan','Alkaram Studio','Metro Cash & Carry',
  'Sana Safinaz','J.','Bata Pakistan','Habib Bank Ltd','UBL Digital',
];

export default function SocialProof() {
  const items = [...BRANDS, ...BRANDS];
  return (
    <section id="social-proof">
      <p className="social-proof-label">Trusted by 500+ businesses across Pakistan &amp; beyond</p>
      <div className="marquee-wrapper">
        <div className="marquee-track" id="marquee-track">
          {items.map((b, i) => (
            <span key={i} className="marquee-item">{b} <span className="marquee-sep">·</span></span>
          ))}
        </div>
      </div>
    </section>
  );
}
