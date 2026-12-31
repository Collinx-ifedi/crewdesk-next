'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [['/', 'Home'], ['/services/', 'Services'], ['/projects/', 'Projects'], ['/about/', 'About us'], ['/process/', 'Our process'], ['/contact/', 'Contact']];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('keydown', onKey); };
  }, []);
  const items = links.map(([href, label]) => (
    <Link key={href} href={href} aria-current={path === href ? 'page' : undefined} onClick={() => setOpen(false)}>{label}</Link>
  ));
  return (
    <>
      <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
        <div className="container">
          <Link className="logo" href="/"><img src="/images/logo.png" alt="Crewdesk" /></Link>
          <nav className="links" aria-label="Main">{items}</nav>
          <button className="btn mob-toggle" type="button" aria-expanded={open} onClick={() => setOpen(true)}>Menu</button>
        </div>
      </header>
      <div id="mobile-nav-bg" className={open ? 'on' : ''} onClick={() => setOpen(false)} />
      <nav className={`mobile-nav${open ? ' on' : ''}`} aria-label="Mobile">
        <button className="btn" type="button" onClick={() => setOpen(false)}>Close</button>
        {items}
      </nav>
    </>
  );
}
