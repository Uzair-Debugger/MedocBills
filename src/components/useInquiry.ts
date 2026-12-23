import { useCallback, useRef } from 'react';

type Inquiry = {
  name: string;
  email: string;
  message: string;
  phone?: string;
  service?: string;
  preferredDate?: string;
  state?: string;
};

export function useInquiry() {
  // Reuse the provider key on an unchanged retry, without persisting form data.
  const attempt = useRef<{ body: string; key: string } | null>(null);
  return useCallback(async (inquiry: Inquiry) => {
    const body = JSON.stringify(inquiry);
    if (attempt.current?.body !== body) {
      attempt.current = { body, key: crypto.randomUUID() };
    }
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Idempotency-Key': attempt.current.key },
      body,
    });
    if (!response.ok) {
      const result = await response.json().catch(() => null);
      throw new Error(result?.error || 'Unable to send your message. Please try again.');
    }
    attempt.current = null;
  }, []);
}
