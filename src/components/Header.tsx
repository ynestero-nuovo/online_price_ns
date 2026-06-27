import Image from "next/image";
import Link from "next/link";
import type { Clinic } from "@/lib/types";

export default function Header({ clinic }: { clinic: Clinic }) {
  const logoSrc = clinic.logoHeader ?? clinic.logo;

  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/60 bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-3xl items-center justify-center px-4 sm:px-6">
        <Link
          href="/"
          aria-label={`${clinic.name} — головна`}
          className="inline-flex items-center transition-opacity hover:opacity-80"
        >
          <Image
            src={logoSrc}
            alt={clinic.name}
            width={1228}
            height={288}
            priority
            unoptimized
            className="h-[42px] w-auto sm:h-12"
          />
        </Link>
      </div>
    </header>
  );
}
