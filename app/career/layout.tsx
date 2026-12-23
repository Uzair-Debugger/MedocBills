import { pageMetadata } from '@/src/lib/metadata';

export const metadata = pageMetadata('/career');

export default function CareerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
