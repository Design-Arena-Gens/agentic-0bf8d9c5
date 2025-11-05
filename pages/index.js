import Head from 'next/head';

const products = [
  {
    name: 'Philips Series 3000 BT3231/15',
    tag: 'Best overall beard trimmer',
    type: 'Beard Trimmer',
    estPrice: 'BDT 3,800?4,800',
    strengths: ['Zoom wheel with 20 length settings (0.5?10mm)', 'Lift & Trim PRO for even cutting', '60 min cordless runtime, USB charging'],
    bestFor: 'Daily trimming and shaping with reliable performance',
    buy: 'https://www.daraz.com.bd/catalog/?q=Philips%20BT3231%2F15',
  },
  {
    name: 'Xiaomi Mi Beard Trimmer 2',
    tag: 'Best value for money',
    type: 'Beard Trimmer',
    estPrice: 'BDT 2,800?3,500',
    strengths: ['Precision 0.5mm steps, 40 length settings', '90 min runtime, travel lock', 'Stainless steel blades, quiet motor'],
    bestFor: 'Budget-friendly precision for stubble to medium beards',
    buy: 'https://www.daraz.com.bd/catalog/?q=Xiaomi%20Mi%20Beard%20Trimmer%202',
  },
  {
    name: 'Panasonic ER-207K',
    tag: 'Smooth and gentle trimming',
    type: 'Beard/Hair Trimmer',
    estPrice: 'BDT 3,200?4,200',
    strengths: ['Japanese blade technology', '0.5?18mm with comb', 'Corded and cordless use'],
    bestFor: 'Sensitive skin and versatile hair/beard use',
    buy: 'https://www.daraz.com.bd/catalog/?q=Panasonic%20ER-207',
  },
  {
    name: 'Philips OneBlade QP2525/10',
    tag: 'Best for trim + shave combo',
    type: 'Hybrid Trimmer/Shaver',
    estPrice: 'BDT 3,900?4,900',
    strengths: ['Trims, edges, and shaves any length', 'Less irritation than razors', '3 stubble combs included'],
    bestFor: 'Fast trim with comfortable close shave finish',
    buy: 'https://www.daraz.com.bd/catalog/?q=Philips%20OneBlade%20QP2525',
  },
  {
    name: 'Philips Nose Trimmer Series 3000 (NT3650/16)',
    tag: 'Best nose & ear hair trimmer',
    type: 'Nose/Ear Trimmer',
    estPrice: 'BDT 1,600?2,200',
    strengths: ['ProtecTube technology, no pulling', 'Washable, AA battery powered', 'Eyebrow combs included'],
    bestFor: 'Quick, painless nose and ear hair removal',
    buy: 'https://www.daraz.com.bd/catalog/?q=Philips%20NT3650',
  },
  {
    name: 'Kemei KM-1012 3-in-1',
    tag: 'Budget multi-groom kit',
    type: 'Multi-Groom',
    estPrice: 'BDT 1,200?1,800',
    strengths: ['Multiple heads: beard, detail, nose', 'Decent battery for the price', 'Wide availability'],
    bestFor: 'Starter kit covering trim + nose hair',
    buy: 'https://www.daraz.com.bd/catalog/?q=Kemei%20KM-1012',
  },
];

export default function Home() {
  return (
    <>
      <Head>
        <title>Best Trimmer in Bangladesh (Trim, Shave, Nose) ? 2025</title>
        <meta name="description" content="Top picks in Bangladesh for beard trimming, comfortable shaving alternatives, and nose hair removal. Curated list with pros, price ranges, and buying links." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0b1220" />
        <meta property="og:title" content="Best Trimmer in Bangladesh ? Trim, Shave, Nose (2025)" />
        <meta property="og:description" content="Curated picks for trimming, shaving alternatives, and nose hair removal in Bangladesh." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://agentic-0bf8d9c5.vercel.app" />
      </Head>
      <main className="container">
        <header className="header">
          <h1 className="title">Best Trimmers in Bangladesh</h1>
          <p className="subtitle">Trim, shave-alternative, and nose hair removal ? updated 2025</p>
        </header>

        <section className="section">
          <h2>Editor?s top picks</h2>
          <p>These models balance performance, comfort, and value for availability in Bangladesh.</p>
          <div className="grid">
            {products.map((p) => (
              <article key={p.name} className="card">
                <span className="badge">{p.tag}</span>
                <h3>{p.name}</h3>
                <div className="meta">
                  <span className="type">{p.type}</span>
                  <span className="price">{p.estPrice}</span>
                </div>
                <p><strong>Best for:</strong> {p.bestFor}</p>
                <p><strong>Highlights:</strong> {p.strengths.join(' ? ')}</p>
                <div className="btns">
                  <a className="btn" href={p.buy} target="_blank" rel="noopener noreferrer">Check availability</a>
                  <a className="btn secondary" href={`https://www.google.com/search?q=${encodeURIComponent(p.name + ' Bangladesh')}`} target="_blank" rel="noopener noreferrer">Google it</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <h2>Quick guide: pick the right tool</h2>
          <p><strong>Trim (beard/hair):</strong> Choose adjustable length settings (0.5?10mm+), stainless blades, 60?90 min battery.</p>
          <p><strong>Shave alternative:</strong> Hybrid tools like OneBlade give close results with less irritation than razors.</p>
          <p><strong>Nose hair:</strong> Dedicated nose trimmers prevent pulling; look for washable heads.</p>
        </section>

        <p className="footer">Pricing varies by seller. Always check authenticity and warranty in Bangladesh.</p>
      </main>
    </>
  );
}
