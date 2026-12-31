import Link from 'next/link';
import Projects from '@/components/Projects';

export const metadata = { title: 'Projects' };

export default function ProjectsPage() {
  return (
    <>
      <div className="green page-head"><div className="container"><h1>Our projects</h1><p>Completed and ongoing construction work.</p></div></div>
      <section className="section "><div className="container"><h2 className="reveal">Portfolio</h2><Projects filters /></div></section>
      <section className="section green"><div className="container"><h2 className="reveal">Have a project in mind?</h2><p>Tell us about your site and what you want to build.</p><Link className="btn" href="/contact/">Discuss Your Project</Link></div></section>
    </>
  );
}
