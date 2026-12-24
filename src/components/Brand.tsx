import Image from 'next/image';
import Link from 'next/link';
import { useId } from 'react';
import logo from '@/src/assets/logo.webp';

// Map the original magenta and blue channels to the two theme inks.
// The constant column sets the tagline color. Keep the original alpha.
const header = `
  .35 -.14 0 0 .30
  .04 -.15 0 0 .21
  .04 -.15 0 0 .21
  0 0 0 1 0`;
const footer = `
  .04 .13 0 0 .86
  -.23 .37 0 0 .80
  -.34 .42 0 0 .74
  0 0 0 1 0`;

export default function Brand({ inverse = false }: { inverse?: boolean }) {
  const id = 'brand-' + useId().replace(/[^a-zA-Z0-9_-]/g, '');
  return <Link className="brand" href="/" aria-label="MedocBills home">
    <svg width="0" height="0" aria-hidden="true" className="absolute">
      <defs>
        <filter id={id} colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values={inverse ? footer : header} />
        </filter>
      </defs>
    </svg>
    <Image src={logo} alt="MedocBills — US Healthcare & IT Solutions"
      sizes="220px" quality={90} loading="eager" style={{ filter: `url(#${id})` }} />
  </Link>;
}
