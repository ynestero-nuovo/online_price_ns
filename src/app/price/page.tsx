import type { Metadata } from "next";
import pricesJson from "@/data/prices.json";
import type { PriceData } from "@/lib/types";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PriceList from "@/components/PriceList";
import PriceNotice from "@/components/PriceNotice";

const data = pricesJson as PriceData;

const TITLE = "NUOVO SKIN | Прайс на послуги";
const DESCRIPTION =
  "Переглянь прайс NUOVO SKIN: класична, інʼєкційна, апаратна косметологія, дерматологія та інші послуги. Ціни на консультації, процедури та догляд.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/price" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    // Resolved against metadataBase (layout) -> https://nuovoskin.clinic/price
    url: "/price",
    siteName: "NUOVO SKIN",
    locale: "uk_UA",
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function PricePage() {
  const { clinic, currency, categories } = data;

  return (
    <div className="flex min-h-screen flex-col">
      <Header clinic={clinic} />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 pb-16 pt-7 sm:px-6 sm:pt-9">
        <div className="mb-5">
          <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-[2rem]">
            Прайс на послуги
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-stone-500">
            Класична, інʼєкційна та апаратна косметологія, дерматологія та догляд.
          </p>
        </div>
        <PriceList
          categories={categories}
          currency={currency}
          notice={
            <PriceNotice
              bookingUrl={clinic.booking}
              instagramUrl={clinic.instagram}
              telegramUrl={clinic.telegram}
            />
          }
        />
      </main>
      <Footer clinic={clinic} />
    </div>
  );
}
