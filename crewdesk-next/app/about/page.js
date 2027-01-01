import Link from 'next/link';

export const metadata = { title: 'About us' };

export default function AboutUsPage() {
  return (
    <>
      <div className="green page-head"><div className="container"><h1>About Crewdesk</h1><p>A construction and property development company in Port Harcourt, Rivers State.</p></div></div>
      <section className="section white"><div className="container"><h2 className="reveal">Company overview</h2><p>Founded in 2023, Crewdesk Ltd is a construction and property development company based in Port Harcourt, Rivers State. We believe a good property begins long before the keys change hands: it begins with sound planning, solid construction and careful finishing.</p><p>Our construction work, led by 4-bedroom duplexes, brings contemporary design together with practical living. We aim to keep clients informed, to take the details seriously and to build homes that stand up to daily life.</p></div></section>
      <section className="section "><div className="container"><h2 className="reveal">Mission, vision and values</h2><div className="grid"><article className="card"><h3>Mission</h3><p>To deliver safe, durable construction with disciplined management.</p></article><article className="card"><h3>Vision</h3><p>To be a trusted construction and engineering partner in Nigeria.</p></article><article className="card"><h3>Values</h3><p>Integrity, quality, safety and accountability.</p></article></div></div></section>
      <section className="section "><div className="container"><h2 className="reveal">Capabilities, quality and safety</h2><p>Planning, construction, finishing and handover, coordinated by one team.</p><details className="accordion-item"><summary>Quality</summary><p>Materials and workmanship are checked against drawings and specifications.</p></details><details className="accordion-item"><summary>Health and safety</summary><p>Site risks are assessed before work begins and reviewed as it progresses.</p></details><details className="accordion-item"><summary>Environment</summary><p>Waste, dust, noise and drainage are managed to limit impact on neighbours.</p></details></div></section>
      <section className="section green"><div className="container"><h2 className="reveal">Have a project in mind?</h2><p>Tell us about your site and what you want to build.</p><Link className="btn" href="/contact/">Discuss Your Project</Link></div></section>
    </>
  );
}
