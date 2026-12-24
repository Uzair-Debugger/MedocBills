'use client';
import { useSession, signOut } from 'next-auth/react';
import Brand from './Brand';
import { navItems } from '../constants/data';
import { services, servicePath } from '../constants/services';
import { useState, useCallback, ChangeEvent, FormEvent } from 'react';
import { useInquiry } from '@/src/components/useInquiry';
import { toast } from 'react-toastify';
import Link from 'next/link';
import { CustomButton } from './layout';
import { SITE_CONFIG } from '../constants/seo';

export default function Footer() {
  const { status } = useSession();
  const { contact, social } = SITE_CONFIG;
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const sendInquiry = useInquiry();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = useCallback(async (e: FormEvent) => {
    e.preventDefault();

    if (!email || !message) {
      toast.error('Please fill in all fields', {
        className: 'bg-red-50 text-red-700 border-red-200',
      });
      return;
    }

    setIsSubmitting(true);
    try {
      await sendInquiry({ name: 'Footer inquiry', email, message });
      toast.success('Message sent successfully!', { className: 'bg-green-50 text-green-700 border-green-200' });
      setEmail('');
      setMessage('');
    } catch (submitError) {
      toast.error(submitError instanceof Error ? submitError.message : 'Unable to send your message.', { className: 'bg-red-50 text-red-700 border-red-200' });
    } finally {
      setIsSubmitting(false);
    }
  }, [email, message, sendInquiry]);

  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Brand inverse />
            <address>
              <a href={contact.phoneE164}>{contact.phoneDisplay}</a>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              <p>{contact.address.full}</p>
            </address>
            <p>Monday – Friday<br />8:30 AM – 5:00 PM</p>
          </div>
          <nav aria-label="Company">
            <h2>Company</h2>
            {navItems.map(item => <Link key={item.path} href={item.path}>{item.label}</Link>)}
            <Link href="/guides/medical-billing-costs">Billing costs guide</Link>
            <Link href="/guides/claim-rejection-vs-denial">Rejections vs. denials</Link>
          </nav>
          <nav aria-label="Billing services">
            <h2>Services</h2>
            {services.slice(0, 6).map(item => <Link key={item.slug} href={servicePath(item)}>{item.title}</Link>)}
            <Link href="/services">All services</Link>
          </nav>
          <section>
            <h2>Quick contact</h2>
            <form onSubmit={handleSubmit} className="space-y-4 mb-6">
              <div>
                <label htmlFor="footer-email" className="sr-only">Email</label>
                <input
                  id="footer-email"
                  type="email"
                  placeholder="Work email" autoComplete="email"
                  value={email}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                  required
                  className="input"
                />
              </div>

              <div>
                <label htmlFor="footer-message" className="sr-only">Message</label>
                <p className="text-sm text-white">Business inquiries only. Do not include patient or claim details.</p>
                <textarea
                  id="footer-message"
                  placeholder="Message"
                  value={message}
                  onChange={(e: ChangeEvent<HTMLTextAreaElement>) => setMessage(e.target.value)}
                  rows={4}
                  required
                  className="input resize-none"
                />
              </div>

              <CustomButton type="submit" variant="secondary" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </CustomButton>
            </form>
          </section>
        </div>
        <div className="bottom">
          <span>© {new Date().getFullYear()} MedocBills LLC</span>
          <div className="flex flex-wrap gap-4">
            {Object.entries(social).map(([name, url]) =>
              <a key={name} className="capitalize" href={url}>{name}</a>)}
          </div>
          {status === 'authenticated' ? <div className="flex gap-4">
            <a href="/admin">Dashboard</a>
            <button type="button" onClick={() => signOut({ callbackUrl: '/' })}>Sign out</button>
          </div> : <Link prefetch={false} href="/api/auth/signin">Admin sign in</Link>}
        </div>
      </div>
    </footer>
  );
}
