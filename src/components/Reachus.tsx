"use client";
import { Mail, MapPin, Phone } from 'lucide-react';
import { useState, ChangeEvent, FormEvent } from 'react';
import { useInquiry } from '@/src/components/useInquiry';
import { toast } from 'react-toastify';
import { CustomButton, Typography } from './layout';
import { RequestFormData } from '../constants/schema';
import { SITE_CONFIG } from '../constants/seo';
import { services_reachus, states } from '../constants/data';

const RequestCallBackForm = () => {
  const [formData, setFormData] = useState<RequestFormData>({
    name: '',
    email: '',
    phone: '',
    service: '',
    state: '',
    date: '',
    message: '',
  });
  const sendInquiry = useInquiry();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const requiredFields = ['name', 'email', 'phone', 'message'];
    for (const field of requiredFields) {
      if (!formData[field as keyof RequestFormData]) {
        toast.error('Please fill in all required fields.', {
          className: 'bg-red-50 text-red-700 border-red-200',
        });
        return;
      }
    }

    setIsSubmitting(true);
    try {
      await sendInquiry({ ...formData, preferredDate: formData.date });
      toast.success('Message sent successfully!', { className: 'bg-green-50 text-green-700 border-green-200' });
      setFormData({ name: '', email: '', phone: '', service: '', state: '', date: '', message: '' });
    } catch (submitError) {
      toast.error(submitError instanceof Error ? submitError.message : 'Unable to send your message.', { className: 'bg-red-50 text-red-700 border-red-200' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section aria-labelledby="request-callback-heading" className="wrap block-space callback">
      <div className="grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-2xl">
        {/* Left Side - Form */}
        <div className="bg-secondary-dark p-6 md:p-10">
          <Typography as="h2" id="request-callback-heading" variant="h1" className="text-white mb-10">
            Request a callback
          </Typography>
          <form aria-label="Contact us form" onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col">
                <label htmlFor="name" className="text-white text-sm mb-2">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Name"
                  className="w-full bg-white border border-white rounded-md px-4 py-3 text-gray-800 placeholder-gray-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  required
                />
              </div>

              <div className="flex flex-col">
                <label htmlFor="email" className="text-white text-sm mb-2">Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  className="w-full bg-white border border-white rounded-md px-4 py-3 text-gray-800 placeholder-gray-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  required
                />
              </div>

              <div className="flex flex-col">
                <label htmlFor="phone" className="text-white text-sm mb-2">Phone Number</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone No."
                  className="w-full bg-white border border-white rounded-md px-4 py-3 text-gray-800 placeholder-gray-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  required
                />
              </div>

              <div className="flex flex-col">
                <label htmlFor="service" className="text-white text-sm mb-2">Service</label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full bg-white border border-white rounded-md px-4 py-3 text-gray-800 appearance-none"
                  required
                >
                  <option value="" disabled>- Service -</option>
                  {services_reachus.map((service) => (
                    <option key={service} value={service}>{service}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col">
                <label htmlFor="state" className="text-white text-sm mb-2">State</label>
                <select
                  id="state"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  className="w-full bg-white border border-white rounded-md px-4 py-3 text-gray-800 appearance-none"
                  required
                >
                  <option value="" disabled>- State -</option>
                  {states.map((state) => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col">
                <label htmlFor="date" className="block text-white">Preferred callback date (subject to confirmation)</label>
                <input
                  id="date"
                  name="date"
                  type="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full bg-white border border-white rounded-md px-4 py-3 text-gray-800"
                  required
                />
              </div>
            </div>

            <div className="flex flex-col">
              <label htmlFor="message" className="text-white text-sm mb-2">Message</label>
              <p className="text-sm text-white">Business inquiries only. Do not include patient or claim details.</p>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                placeholder="Message"
                className="w-full bg-white border border-white rounded-md px-4 py-4 text-gray-800 placeholder-gray-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white resize-none"
                required
              />
            </div>

            <CustomButton
              type="submit"
              variant="outline"
              disabled={isSubmitting}
              className="w-full bg-white border-white text-primary font-bold py-3 rounded-md hover:bg-gray-100"
            >
              {isSubmitting ? 'Sending...' : 'Request a callback'}
            </CustomButton>
          </form>
        </div>

        {/* Right Side - Contact MedocBills + Map */}
        <div className="tint p-6 md:p-10 flex flex-col">
          <h2 className="mb-8">
            Contact MedocBills
          </h2>

          <div className="space-y-5 mb-8">
            <p className="flex items-center gap-3">
              <Phone size={20} aria-hidden className="shrink-0 text-secondary-dark" />
              <a href={SITE_CONFIG.contact.phoneE164} className="font-medium underline">{SITE_CONFIG.contact.phoneDisplay}</a>
            </p>
            <p className="flex items-center gap-3">
              <Mail size={20} aria-hidden className="shrink-0 text-secondary-dark" />
              <a href={`mailto:${SITE_CONFIG.contact.email}`} className="font-medium underline break-all">{SITE_CONFIG.contact.email}</a>
            </p>
            <p className="flex items-center gap-3">
              <MapPin size={20} aria-hidden className="shrink-0 text-secondary-dark" />
              <span className="font-medium">
                835 Wilshire Blvd, Ste 500 #513, Los Angeles, CA 90017
              </span>
            </p>
          </div>

          {/* Google Map - lazy loaded */}
          <div className="flex-1 min-h-64 rounded-lg overflow-hidden shadow-lg">
            <iframe
              title="MedocBills Office Location"
              src="https://maps.google.com/maps?width=100%25&height=450&hl=en&q=835%20Wilshire%20Blvd%20Ste%20500%20%23513%20Los%20Angeles%20CA%2090017&t=&z=15&ie=UTF8&iwloc=B&output=embed"
              width="100%"
              height="100%"
              loading="lazy"
              frameBorder={0}
              scrolling="no"
              className="border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default RequestCallBackForm;