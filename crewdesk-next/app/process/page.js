import Link from 'next/link';

export const metadata = { title: 'Our process' };

export default function OurProcessPage() {
  return (
    <>
      <div className="green page-head"><div className="container"><h1>Our process</h1><p>From first conversation to handover.</p></div></div>
      <section className="section "><div className="container"><h2 className="reveal">Seven stages</h2><ol className="timeline"><li><h3>Initial consultation</h3><p>We discuss your objectives, site, budget and timeline.</p></li><li><h3>Project assessment</h3><p>We review the site, drawings, constraints and risks.</p></li><li><h3>Planning and technical coordination</h3><p>Designs, approvals and specialist inputs are aligned.</p></li><li><h3>Cost estimation and scheduling</h3><p>You receive an estimate and a construction programme.</p></li><li><h3>Construction execution</h3><p>Site teams deliver the work under supervision.</p></li><li><h3>Quality assurance and safety inspections</h3><p>Work is inspected at defined stages and defects are corrected.</p></li><li><h3>Completion and handover</h3><p>Final inspection, documentation and handover.</p></li></ol></div></section>
      <section className="section green"><div className="container"><h2 className="reveal">Have a project in mind?</h2><p>Tell us about your site and what you want to build.</p><Link className="btn" href="/contact/">Discuss Your Project</Link></div></section>
    </>
  );
}
