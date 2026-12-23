'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { ArrowUpRight, BriefcaseBusiness, LayoutGrid, LogOut, Mail, Settings2, UsersRound } from 'lucide-react';
import Brand from '../Brand';

const sections = [
  { path: '/admin/jobs', label: 'Job posts', icon: BriefcaseBusiness, text: 'Write a new listing or update an open position.' },
  { path: '/admin/applications', label: 'Applications', icon: UsersRound, text: 'Review résumés and update candidate status.' },
  { path: '/admin/email-history', label: 'Email history', icon: Mail, text: 'Check inquiry and application notifications.' },
  { path: '/admin/settings', label: 'Settings', icon: Settings2, text: 'Manage your display name and contact email.' },
];

export function Workspace({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const links = [{ path: '/admin', label: 'Overview', icon: LayoutGrid }, ...sections];
  return (
    <div className="workspace">
      <header>
        <div className="wrap row">
          <Brand />
          <div className="staff-actions">
            <Link href="/">View website <ArrowUpRight size={17} aria-hidden /></Link>
            <button onClick={() => signOut({ callbackUrl: '/' })}>
              <LogOut size={17} aria-hidden /> Sign out
            </button>
          </div>
        </div>
        <nav aria-label="Administration" className="wrap">
          {links.map(({ path, icon: Icon, label }) =>
            <Link key={path} href={path} aria-current={pathname === path ? 'page' : undefined}>
              <Icon size={18} aria-hidden />{label}
            </Link>
          )}
        </nav>
      </header>
      {children}
    </div>
  );
}

export function Overview() {
  return <main>
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <section className="admin-intro">
        <p>Administration</p>
        <h1>MedocBills workspace</h1>
        <p>Manage hiring, review messages and update your account.</p>
      </section>
      <div className="admin-cards">
        {sections.map(({ path, label, icon: Icon, text }) => (
          <Link key={path} href={path}>
            <div className="row"><Icon size={28} aria-hidden /><ArrowUpRight size={20} aria-hidden /></div>
            <h2>{label}</h2>
            <p>{text}</p>
          </Link>
        ))}
      </div>
    </div>
  </main>;
}
