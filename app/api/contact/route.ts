import prisma from '@/src/lib/prisma';
import { env } from '@/src/lib/env';
import { sendEmail, serviceInquiryConfirmation, serviceInquiryEmail } from '@/src/lib/email';
import { EmailStatus } from '@/src/generated/prisma/enums';
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().toLowerCase().email().max(254),
  phone: z.string().trim().max(40).optional().default(''),
  service: z.string().trim().max(120).optional().default(''),
  state: z.string().trim().max(120).optional().default(''),
  preferredDate: z.string().trim().max(40).optional().default(''),
  message: z.string().trim().min(1).max(5000),
});

export async function POST(request: Request) {
  let body: unknown;
  try { body = await request.json(); } catch { return Response.json({ error: 'Invalid request body.' }, { status: 400 }); }
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return Response.json({ error: parsed.error.issues[0]?.message ?? 'Please provide valid contact information.' }, { status: 400 });

  const key = request.headers.get('Idempotency-Key');
  if (key !== null && !z.uuid().safeParse(key).success) {
    return Response.json({ error: 'Invalid inquiry identifier.' }, { status: 400 });
  }

  const unavailable = () => Response.json({
    error: 'We could not confirm your inquiry. Please try again or email us directly.',
  }, { status: 503 });

  let adminId: number | undefined;
  try {
    const admin = await prisma.admin.findFirst({ orderBy: { id: 'asc' }, select: { id: true, email: true } });
    adminId = admin?.id;
    const delivery = await sendEmail({
      adminId, recipient: admin?.email ?? env.ADMIN_EMAIL,
      ...serviceInquiryEmail(parsed.data), template: 'service_inquiry',
      idempotencyKey: key ? `inquiry/${key}` : undefined,
    });
    if (delivery.status !== EmailStatus.SENT) return unavailable();
  } catch {
    console.error('Inquiry handoff could not be confirmed.');
    return unavailable();
  }

  // A secondary email failure must not ask the visitor to resubmit an accepted lead.
  try {
    const receipt = await sendEmail({
      adminId, recipient: parsed.data.email,
      ...serviceInquiryConfirmation(parsed.data.name), template: 'service_inquiry_confirmation',
      idempotencyKey: key ? `receipt/${key}` : undefined,
    });
    if (receipt.status !== EmailStatus.SENT) console.warn('Inquiry receipt was not sent.');
  } catch {
    console.warn('Inquiry receipt could not be confirmed.');
  }

  return Response.json({ message: 'Your inquiry was sent successfully.' }, { status: 201 });
}
