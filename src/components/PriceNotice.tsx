import { InfoIcon } from "@/components/icons";

type Props = {
  bookingUrl?: string;
  instagramUrl: string;
  telegramUrl: string;
};

const linkClass =
  "font-medium text-accent-dark underline underline-offset-2 transition-colors hover:text-accent";

export default function PriceNotice({
  bookingUrl,
  instagramUrl,
  telegramUrl,
}: Props) {
  return (
    <aside
      role="note"
      aria-label="Важлива інформація"
      className="mb-4 flex items-start gap-3 rounded-2xl border border-accent/30 bg-accent-soft p-4"
    >
      <InfoIcon className="mt-0.5 h-5 w-5 shrink-0 text-accent-dark" />
      <p className="text-sm leading-relaxed text-ink">
        Прайс діє з <strong className="font-semibold">1 липня 2026</strong>.
        Встигніть записатись на візит за старою ціною до{" "}
        <strong className="font-semibold">30 червня 2026 до 20:00</strong>. Для
        запису скористайтесь{" "}
        {bookingUrl ? (
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            онлайн записом
          </a>
        ) : (
          "онлайн записом"
        )}{" "}
        або звертайсь у{" "}
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          директ інстаграм
        </a>{" "}
        або в{" "}
        <a
          href={telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          телеграм
        </a>
        .
      </p>
    </aside>
  );
}
