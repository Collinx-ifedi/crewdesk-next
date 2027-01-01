import Link from 'next/link';
import Projects from '@/components/Projects';

export default function HomePage() {
  return (
    <>
      <section className="hero"><div className="container"><h1>Building with Precision. Delivering with Excellence.</h1><p>We deliver construction solutions through engineering expertise, disciplined project management and an uncompromising commitment to quality.</p><Link className="btn" href="/contact/">Discuss Your Project</Link><Link className="btn ghost" href="/projects/">Explore Our Projects</Link></div></section>
      <section className="section white"><div className="container"><h2 className="reveal">A construction and property development company based in Port Harcourt</h2><p>Crewdesk focuses exclusively on construction and propertydevelopment, taking projects from first consultation to handover.</p><Link href="/about/">About Crewdesk</Link></div></section>
      <section className="section "><div className="container"><h2 className="reveal">Core services</h2><div className="grid"><article className="card"><h3>Building construction</h3><p>Delivery of new buildings, from foundations to finishes.</p></article><article className="card"><h3>Civil engineering</h3><p>Site works, drainage, roads and supporting infrastructure.</p></article><article className="card"><h3>Structural engineering and construction</h3><p>Sound structural frames, built to approved engineering designs.</p></article></div><p><Link href="/services/">View all services</Link></p></div></section>
      <section className="section white"><div className="container"><h2 className="reveal">Featured projects</h2><Projects limit={3} /></div></section>
      <section className="section "><div className="container"><h2 className="reveal">Why choose Crewdesk</h2><div className="grid"><article className="card"><h3>Engineering discipline</h3><p>Decisions start from drawings, site conditions and specifications.</p></article><article className="card"><h3>Clear management</h3><p>Agreed scope, programme and reporting.</p></article><article className="card"><h3>Accountable delivery</h3><p>One point of responsibility through to handover.</p></article></div></div></section>
      <section className="section white"><div className="container"><h2 className="reveal">How we work</h2><p>Seven stages take your project from consultation to handover.</p><Link className="btn" href="/process/">See our process</Link></div></section>
      <section className="section "><div className="container"><h2 className="reveal">Quality, safety and environment</h2><details className="accordion-item"><summary>Quality</summary><p>Materials and workmanship are checked against drawings and specifications.</p></details><details className="accordion-item"><summary>Health and safety</summary><p>Site risks are assessed before work begins and reviewed as it progresses.</p></details><details className="accordion-item"><summary>Environment</summary><p>Waste, dust, noise and drainage are managed to limit impact on neighbours.</p></details></div></section>
      <section className="section green"><div className="container"><h2 className="reveal">Have a project in mind?</h2><p>Tell us about your site and what you want to build.</p><Link className="btn" href="/contact/">Discuss Your Project</Link></div></section>
    </>
  );
}
