import { pageMetadata } from '@/src/lib/metadata';

export const metadata = pageMetadata('/clients');

export default function ClientsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
