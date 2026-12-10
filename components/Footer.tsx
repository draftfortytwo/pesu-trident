import Link from 'next/link';
import { conference, hosts, links, contact, logo, registrationHref } from '@/content/site';
import { Arrow } from './Icons';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <Link className="foot-name" href="/" aria-label={`${logo.alt}. Home`}>
              <img src={logo.src} alt="" width={logo.w} height={logo.h} />
            </Link>
            <p>International Conference on {conference.fullName}.</p>
            <div className="foot-host">
              <span>Hosted by</span>
              <b>{hosts.hostedBy.name}</b>
            </div>
          </div>
          <nav className="foot-col" aria-label="Conference">
            <h4>Conference</h4>
            <ul>
              <li><Link href="/about-pes">About PES</Link></li>
              <li><Link href="/committee">Committee</Link></li>
              <li><Link href="/key-speakers">Key Speakers</Link></li>
              <li><Link href="/schedule">Schedule</Link></li>
            </ul>
          </nav>
          <nav className="foot-col" aria-label="Authors">
            <h4>Authors</h4>
            <ul>
              <li><Link href="/call-for-papers">Call for Papers</Link></li>
              <li><Link href="/submission">Submission</Link></li>
              <li>{/^https?:/.test(registrationHref)
                ? <a href={registrationHref} target="_blank" rel="noopener noreferrer">Registration</a>
                : <Link href={registrationHref}>Registration</Link>}</li>
              <li><Link href="/#dates-title">Important dates</Link></li>
            </ul>
          </nav>
          <div className="foot-col">
            <h4>Contact</h4>
            <ul>
              {contact.email && <li className="foot-mail"><span>Queries</span><a href={`mailto:${contact.email}`}>{contact.email}</a></li>}
              {contact.chairEmail && <li className="foot-mail"><span>Conference chair</span><a href={`mailto:${contact.chairEmail}`}>{contact.chairEmail}</a></li>}
              {contact.phone && <li><a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a></li>}
              <li><Link href="/contact">Contact Us</Link></li>
            </ul>
            <div className="foot-social">
              <a href={links.instagram} target="_blank" rel="noopener" aria-label="C-ISFCR on Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
              </a>
              <a href={links.linkedin} target="_blank" rel="noopener" aria-label="C-ISFCR on LinkedIn">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4z" /></svg>
              </a>
            </div>
          </div>
        </div>
        <div className="foot-base">
          <span>© {conference.year} PESU C-ISFCR · Co-sponsored by IEEE Bangalore Section and IEEE RAS</span>
          <a href="#main" className="to-top">Back to top <Arrow /></a>
        </div>
      </div>
    </footer>
  );
}
