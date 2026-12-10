'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { nav, logo, registrationHref } from '@/content/site';
import { Arrow } from './Icons';
import { gsap } from '@/lib/gsap';

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  // home page on phones: the header logo stays tucked away while the hero logo is on screen
  const [tucked, setTucked] = useState(pathname === '/');
  const menuBtn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const overlay = useRef<HTMLDivElement>(null);

  const isCurrent = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));
  // Registration is the header button, so the inline links skip it
  const inline = nav.filter(n => n.href !== '/registration');
  // Registration opens the CMT portal in a new tab (see registrationHref)
  const regExternal = /^https?:/.test(registrationHref);
  const regProps = regExternal ? { href: registrationHref, target: '_blank', rel: 'noopener noreferrer' } : { href: registrationHref };

  // header hides on scroll down, returns on scroll up
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y <= 420) { setHidden(false); lastY = y; return; }
      if (Math.abs(y - lastY) < 12) return; // ignore tiny reversals so the header doesn't flicker
      setHidden(y > lastY);
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // let other pinned elements (e.g. the track pills) follow the header up and down
  useEffect(() => {
    document.documentElement.classList.toggle('hdr-hidden', hidden && !open);
  }, [hidden, open]);

  useEffect(() => {
    const target = pathname === '/' ? document.querySelector('.hero-title') : null;
    if (!target) { setTucked(false); return; }
    const io = new IntersectionObserver(([e]) => setTucked(e.isIntersecting || e.boundingClientRect.top > 0), {
      rootMargin: '-64px 0px 0px 0px', // counts as gone once it slides under the header
    });
    io.observe(target);
    return () => io.disconnect();
  }, [pathname]);

  // close the menu when the page changes
  useEffect(() => { setOpen(false); }, [pathname]);

  // mobile menu: lock scroll, focus, Escape, staggered entrance
  useEffect(() => {
    if (!open) { document.body.style.overflow = ''; return; }
    document.body.style.overflow = 'hidden';
    closeBtn.current?.focus();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches && overlay.current) {
      gsap.fromTo(overlay.current.querySelectorAll('nav a, .btn'), { y: 16, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: .6, ease: 'power3.out', stagger: .045 });
    }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => { setOpen(false); menuBtn.current?.focus(); };

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className={`site-header${hidden && !open ? ' is-hidden' : ''}`}>
        <div className="wrap bar">
          <Link className={`brand${tucked ? ' is-tucked' : ''}`} href="/" aria-label={`${logo.alt}. Home`}>
            <span className="brand-logo">
              <img className="brand-emblem" src={logo.emblem} alt="" width={logo.h} height={logo.h} />
              <img className="brand-word" src={logo.wordmark} alt="" width={logo.wordmarkW} height={logo.h} />
            </span>
          </Link>
          <nav className="nav" aria-label="Main">
            {inline.map(n => (
              <Link key={n.href} href={n.href} aria-current={isCurrent(n.href) ? 'page' : undefined}>{n.label}</Link>
            ))}
          </nav>
          <a className="btn btn--solid" {...regProps}>Registration</a>
          <button ref={menuBtn} className="menu-btn" type="button" aria-label="Open menu" aria-expanded={open} aria-controls="overlay" onClick={() => setOpen(true)}>
            <span />
          </button>
        </div>
      </header>

      <div ref={overlay} className={`overlay${open ? ' is-open' : ''}`} id="overlay" role="dialog" aria-modal="true" aria-label="Menu">
        <div className="top">
          <Link className="brand" href="/" aria-label={`${logo.alt}. Home`} onClick={() => setOpen(false)}>
            <img className="brand-logo" src={logo.src} alt="" width={logo.w} height={logo.h} />
          </Link>
          <button ref={closeBtn} className="close" type="button" aria-label="Close menu" onClick={close}>×</button>
        </div>
        <nav aria-label="Main, mobile">
          {nav.map(n => n.href === '/registration'
            ? <a key={n.href} {...regProps} onClick={() => setOpen(false)}>{n.label}</a>
            : <Link key={n.href} href={n.href} aria-current={isCurrent(n.href) ? 'page' : undefined} onClick={() => setOpen(false)}>{n.label}</Link>
          )}
        </nav>
        <Link className="btn btn--solid" href="/submission" onClick={() => setOpen(false)}>Submit a paper <Arrow /></Link>
      </div>
    </>
  );
}
