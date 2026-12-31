import './globals.css';
import Link from 'next/link';
import Header from '@/components/Header';
import { site } from '@/data/site';

export const metadata = {
  title: { default: 'Crewdesk | Construction in Port Harcourt', template: '%s | Crewdesk' },
  description: 'Crewdesk Ltd, Port Harcourt, Rivers State.',
  icons: { icon: '/images/favicon.png' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-NG">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Manrope:wght@400;600&display=swap" />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <footer className="footer">
          <div className="container">
            <p className="footer-logo"><Link href="/"><img src="/images/logo.png" alt="Crewdesk" /></Link></p>
            <p>Construction and engineering.<br />{site.address}.</p>
            <p><a href={`mailto:${site.email}`}>{site.email}</a></p>
          </div>
        </footer>
      </body>
    </html>
  );
}
