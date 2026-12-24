import { pageMetadata } from '@/src/lib/metadata';

export const metadata = pageMetadata('/contactus');

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
