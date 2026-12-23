import Link from 'next/link';
import { HeartPulse } from 'lucide-react';

export default function Brand() {
  return <Link className="brand" href="/" aria-label="MedocBills home">
    <HeartPulse size={36} strokeWidth={2.1} aria-hidden />
    <span>Medoc<span>Bills</span></span>
  </Link>;
}
