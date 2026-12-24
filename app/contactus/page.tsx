'use client';

import React, { useState, useMemo, useCallback } from 'react';
import { useInquiry } from '@/src/components/useInquiry';
import { toast } from 'react-toastify';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Typography, CustomButton } from '../../src/components/layout';
import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { services_reachus } from '@/src/constants/data';
import { SITE_CONFIG } from '../../src/constants/seo';
import JsonLd from '../../src/components/JsonLd';

const contactWebPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Contact Us | MedocBills',
    description:
        'Contact MedocBills for professional medical billing services and healthcare revenue cycle management.',
    url: `${SITE_CONFIG.url}/contactus`,
    inLanguage: 'en-US',
};

function ServiceField({ selected = '' }: { selected?: string }) {
    return (
        <div className="text-left">
            <label htmlFor="service" className="mb-2 block text-sm font-semibold text-slate-800">Service of interest (optional)</label>
            <select key={selected} name="service" id="service" defaultValue={selected}
                className="w-full rounded-xl bg-white px-4 py-3 text-slate-900">
                <option value="">General inquiry</option>
                {services_reachus.map(title => <option key={title}>{title}</option>)}
            </select>
        </div>
    );
}

function SelectedService() {
    const service = useSearchParams().get('service') ?? '';
    return <ServiceField selected={services_reachus.includes(service) ? service : ''} />;
}

const ContactUs = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phoneNo: '',
        countryCode: 'USA',
        message: '',
    });

    const sendInquiry = useInquiry();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    }, []);

    const validateForm = useCallback(() => {
        const { firstName, lastName, email, phoneNo, message } = formData;
        if (!firstName.trim() || !lastName.trim() || !email.trim() || !phoneNo.trim() || !message.trim()) {
            toast.error('Please fill in all required fields.', {
                className: 'bg-red-50 text-red-700 border-red-200',
            });
            return false;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            toast.error('Please enter a valid email address.', {
                className: 'bg-red-50 text-red-700 border-red-200',
            });
            return false;
        }
        const phoneRegex = /^[\d\s\-()+]{10,}$/;
        if (!phoneRegex.test(phoneNo)) {
            toast.error('Please enter a valid phone number.', {
                className: 'bg-red-50 text-red-700 border-red-200',
            });
            return false;
        }
        return true;
    }, [formData]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!validateForm()) return;

        setIsSubmitting(true);
        try {
            await sendInquiry({
                name: `${formData.firstName} ${formData.lastName}`,
                email: formData.email,
                service: String(new FormData(e.currentTarget).get('service') ?? ''),
                phone: `${formData.countryCode} ${formData.phoneNo}`,
                message: formData.message,
            });
            toast.success('Thank you. Your inquiry has been sent.', {
                className: 'bg-green-50 text-green-700 border-green-200',
            });
            setFormData({
                firstName: '',
                lastName: '',
                email: '',
                phoneNo: '',
                countryCode: 'USA',
                message: ''
            });
        } catch (submitError) {
            toast.error(submitError instanceof Error ? submitError.message : 'Network error! Please try again.', {
                className: 'bg-red-50 text-red-700 border-red-200',
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    const contactInfo = useMemo(() => [
        {
            icon: 'phone',
            label: 'Call Us',
            value: SITE_CONFIG.contact.phoneDisplay,
            href: SITE_CONFIG.contact.phoneE164,
            ariaLabel: 'Call our support team'
        },
        {
            icon: 'mail',
            label: 'Email Us',
            value: SITE_CONFIG.contact.email,
            href: `mailto:${SITE_CONFIG.contact.email}`,
            ariaLabel: 'Send us an email'
        },
        {
            icon: 'location',
            label: 'Mailing address',
            value: SITE_CONFIG.contact.address.full,
            href: null,
            ariaLabel: 'Our office location'
        },
    ], []);

    return (
        <main className="public tint">
            <div className="wrap block-space contact-layout">
                <section>
                    <p className="eyebrow">Get in touch</p>
                    <h1>Request a quote or consultation</h1>
                    <p className="lead">For a medical billing quote, tell us your specialty, approximate monthly claim volume and which tasks you want to outsource. If you’re unsure, start with a billing question.</p>
                    <ul className="contact-list">
                        {contactInfo.map(info => {
                            const Icon = info.icon === 'phone' ? Phone : info.icon === 'mail' ? Mail : MapPin;
                            return <li key={info.label}>
                                <Icon aria-hidden size={20} />
                                <div><strong>{info.label}</strong>
                                    {info.href ? <a href={info.href}>{info.value}</a> : info.value}
                                </div>
                            </li>;
                        })}
                    </ul>
                </section>
                <section className="form-sheet">
                    <h2>Practice inquiry</h2>
                    <p className="mb-6 mt-2 text-sm">Required fields are marked with an asterisk (*).</p>
                        <form
                            onSubmit={handleSubmit}
                            className="space-y-6"

                            aria-label="Contact form"
                        >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {[
                                    { name: 'firstName', label: 'First name', placeholder: 'John', autoComplete: 'given-name' },
                                    { name: 'lastName', label: 'Last name', placeholder: 'Doe', autoComplete: 'family-name' },
                                ].map((field) => (
                                    <div key={field.name}>
                                        <Typography
                                            as="label"
                                            htmlFor={field.name}
                                            size="sm"
                                            weight="semibold"
                                            color="gray"
                                            className="block mb-2"
                                        >
                                            {field.label} <span aria-hidden="true">*</span>
                                            <span className="sr-only">required</span>
                                        </Typography>
                                        <input
                                            required
                                            aria-required="true"
                                            onChange={handleChange}
                                            type="text"
                                            id={field.name}
                                            name={field.name}
                                            value={formData[field.name as keyof typeof formData]}
                                            placeholder={field.placeholder}
                                            autoComplete={field.autoComplete}
                                            className="w-full px-4 py-3 rounded-md bg-white/95 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-secondary transition duration-200"
                                        />
                                    </div>
                                ))}
                            </div>

                            <div>
                                <Typography as="label" htmlFor="email" size="sm" weight="semibold" color="gray" className="block mb-2 rounded-md">
                                    Email Address <span aria-hidden="true">*</span>
                                    <span className="sr-only">required</span>
                                </Typography>
                                <input
                                    required
                                    aria-required="true"
                                    onChange={handleChange}
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    placeholder="john.doe@example.com"
                                    autoComplete="email"
                                    className="w-full px-4 py-3 rounded-md bg-white/95 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-secondary transition duration-200"
                                />
                            </div>

                            <div>
                                <Typography as="label" htmlFor="phoneNo" size="sm" weight="semibold" color="gray" className="block mb-2">
                                    Phone Number <span aria-hidden="true">*</span>
                                    <span className="sr-only">required</span>
                                </Typography>
                                <div className="flex items-center rounded-md bg-white/95 backdrop-blur-sm focus-within:ring-2 focus-within:ring-secondary transition duration-200">
                                    <select
                                        id="countryCode"
                                        name="countryCode"
                                        value={formData.countryCode}
                                        onChange={handleChange}
                                        className="bg-transparent text-sm rounded-l-xl px-4 py-3 focus:outline-none cursor-pointer font-medium"
                                        aria-label="Select Country Code"
                                    >
                                        <option value="USA">USA (+1)</option>
                                        <option value="UK">UK (+44)</option>
                                        <option value="CA">CA (+1)</option>
                                        <option value="PAK">PAK (+92)</option>
                                    </select>
                                    <input
                                        required
                                        aria-required="true"
                                        onChange={handleChange}
                                        type="tel"
                                        id="phoneNo"
                                        name="phoneNo"
                                        value={formData.phoneNo}
                                        placeholder="(555) 123-4567"
                                        autoComplete="tel"
                                        className="w-full px-4 py-3 rounded-r-xl bg-transparent focus:outline-none"
                                    />
                                </div>
                            </div>

                            <Suspense fallback={<ServiceField />}>
                                <SelectedService />
                            </Suspense>

                            <div>
                                <Typography as="label" htmlFor="message" size="sm" weight="semibold" color="gray" className="block mb-2">
                                    Your Message <span aria-hidden="true">*</span>
                                    <span className="sr-only">required</span>
                                </Typography>
                                <p id="message-guidance" className="text-sm text-slate-800">Business inquiries only. Do not include patient or claim details.</p>
                                <textarea
                                    required
                                    aria-required="true"
                                    onChange={handleChange}
                                    id="message" aria-describedby="message-guidance"
                                    name="message"
                                    rows={5}
                                    value={formData.message}
                                    placeholder="Tell us about your practice and how we can help..."
                                    className="w-full px-4 py-3 rounded-md bg-white/95 backdrop-blur-sm resize-none focus:outline-none focus:ring-2 focus:ring-secondary transition duration-200"
                                ></textarea>
                            </div>

                            <CustomButton
                                type="submit"
                                className="w-full"
                                disabled={isSubmitting}
                                aria-label={isSubmitting ? "Sending message..." : "Send message"}
                            >
                                {isSubmitting ? 'Sending...' : 'Send Message'}
                            </CustomButton>
                        </form>
                </section>
            </div>
            <JsonLd data={contactWebPageSchema} />
        </main>
    );
};

export default ContactUs;
