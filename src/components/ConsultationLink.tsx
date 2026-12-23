import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { mergeClass } from '../utils/classUtils';

type Props = {
  label?: string;
  service?: string;
  className?: string;
  onClick?: () => void;
};

export function ConsultationLink({ service, className, onClick, label = 'Request a consultation' }: Props) {
  return (
    <Link
      href={service ? { pathname: '/contactus', query: { service } } : '/contactus'}
      onClick={onClick}
      className={mergeClass(
        'consult inline-flex gap-3 min-h-12 items-center justify-center rounded-lg bg-primary px-5 py-3 text-center font-medium text-white hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-4',
        className
      )}
    >
      {label} <ArrowUpRight size={18} aria-hidden />
    </Link>
  );
}
