'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { navItems } from '../constants/data';
import { services, servicePath } from '../constants/services';
import { SITE_CONFIG } from '../constants/seo';
import { ConsultationLink } from './ConsultationLink';
import Brand from './Brand';

export default function Navbar() {
  const [open, setOpen] = useState<'mobile' | 'services' | null>(null);
  const nav = useRef<HTMLElement>(null);
  const mobile = useRef<HTMLButtonElement>(null);
  const dropdown = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  const close = () => setOpen(null);
  useEffect(() => {
    if (!open) return;
    function outside(event: Event) {
      if (!nav.current?.contains(event.target as Node)) close();
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        (open === 'mobile' ? mobile : dropdown).current?.focus();
        close();
      }
    }
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    document.addEventListener('keydown', escape);
    window.addEventListener('resize', close);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      document.removeEventListener('keydown', escape);
      window.removeEventListener('resize', close);
    };
  }, [open]);

  const links = navItems.map(item => <Link key={item.path} href={item.path}
    aria-current={path === item.path ? 'page' : undefined} onClick={close}>{item.label}</Link>);
  const phone = <a className="call" href={SITE_CONFIG.contact.phoneE164}>
    <Phone size={16} aria-hidden />{SITE_CONFIG.contact.phoneDisplay}
  </a>;

  return <header className="mast">
    <nav className="wrap" ref={nav} aria-label="Main navigation"
      onClick={event => { if ((event.target as Element).closest('a')) close(); }}>
      <Brand />
      <div className="desktop-links">
        <div className="catalog-menu" onBlur={e => {
          if (!e.currentTarget.contains(e.relatedTarget)) close();
        }}>
          <button ref={dropdown} type="button" aria-expanded={open === 'services'} aria-controls="catalog"
            onClick={() => setOpen(open === 'services' ? null : 'services')}>
            Services <ChevronDown size={16} aria-hidden />
          </button>
          <div id="catalog" hidden={open !== 'services'}>
            <Link href="/services">All services</Link>
            {services.map(item => <Link key={item.slug} href={servicePath(item)}>{item.title}</Link>)}
          </div>
        </div>
        {links.slice(1)}
      </div>
      <div className="desktop-actions">{phone}<ConsultationLink /></div>
      <button type="button" className="nav-toggle" ref={mobile} aria-label="Toggle menu"
        aria-expanded={open === 'mobile'} aria-controls="mobile-menu"
        onClick={() => setOpen(open === 'mobile' ? null : 'mobile')}>
        {open === 'mobile' ? <X /> : <Menu />}
      </button>
      <div id="mobile-menu" hidden={open !== 'mobile'}>
        {links}{phone}<ConsultationLink />
      </div>
    </nav>
  </header>;
}
