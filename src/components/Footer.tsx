import type { Clinic } from "@/lib/types";
import {
  InstagramIcon,
  TelegramIcon,
  PhoneIcon,
  PinIcon,
} from "@/components/icons";

export default function Footer({ clinic }: { clinic: Clinic }) {
  return (
    <footer className="mt-auto border-t border-stone-200/70 bg-white/60">
      <div className="mx-auto w-full max-w-3xl px-4 py-9 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <address className="space-y-3 not-italic">
            <a
              href={clinic.addressUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-2.5 text-sm text-stone-600 transition-colors hover:text-accent-dark"
            >
              <PinIcon className="mt-px h-[18px] w-[18px] shrink-0 text-accent" />
              <span className="underline-offset-2 group-hover:underline">
                {clinic.address}
              </span>
            </a>
            <a
              href={clinic.phoneHref}
              className="group flex items-center gap-2.5 text-sm text-stone-600 transition-colors hover:text-accent-dark"
            >
              <PhoneIcon className="h-[18px] w-[18px] shrink-0 text-accent" />
              <span className="underline-offset-2 group-hover:underline">
                {clinic.phone}
              </span>
            </a>
          </address>

          <div className="flex items-center gap-2.5">
            <a
              href={clinic.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram NUOVO SKIN"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-600 transition-colors hover:border-accent hover:text-accent"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a
              href={clinic.telegram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram NUOVO SKIN"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-600 transition-colors hover:border-accent hover:text-accent"
            >
              <TelegramIcon className="h-5 w-5" />
            </a>
          </div>
        </div>

        <p className="mt-7 text-xs text-stone-500">{clinic.copyright}</p>
      </div>
    </footer>
  );
}
