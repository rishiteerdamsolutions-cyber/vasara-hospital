import Image from 'next/image';
import Link from 'next/link';

export function BrandLogo() {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-3 transition hover:opacity-90"
      aria-label="Vasara Multi-Speciality Hospital home"
    >
      <Image
        src="/vasara-logo.png"
        alt="Vasara Hospital logo"
        width={152}
        height={56}
        priority
        sizes="(max-width: 768px) 160px, 176px"
        className="h-12 w-auto object-contain md:h-14"
      />
      <span className="text-sm font-semibold tracking-tight text-foreground sm:text-base md:text-lg">
        Vasara Multi-Speciality Hospital
      </span>
    </Link>
  );
}
