"use client";

import { Fragment } from "react";
import type { Category, Service } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { ChevronIcon } from "@/components/icons";

type Props = {
  category: Category;
  services: Service[];
  currency: string;
  isOpen: boolean;
  collapsible: boolean;
  onToggle: () => void;
  query: string;
};

function Highlight({ text, query }: { text: string; query: string }) {
  if (!query) return <>{text}</>;
  const index = text.toLowerCase().indexOf(query);
  if (index === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, index)}
      <mark className="rounded-[3px] bg-accent-soft px-0.5 text-ink">
        {text.slice(index, index + query.length)}
      </mark>
      {text.slice(index + query.length)}
    </>
  );
}

export default function CategoryCard({
  category,
  services,
  currency,
  isOpen,
  collapsible,
  onToggle,
  query,
}: Props) {
  const twoCol = category.columns.length >= 2;
  const panelId = `panel-${category.id}`;
  const headerId = `header-${category.id}`;
  const gridTemplate = twoCol
    ? "minmax(0,1fr) auto auto"
    : "minmax(0,1fr) auto";

  const headerClass = "flex w-full items-center gap-3 px-4 py-4 text-left sm:px-5";
  const headerInner = (
    <>
      <span aria-hidden className="text-xl leading-none sm:text-[1.4rem]">
        {category.emoji}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-semibold leading-snug text-ink sm:text-base">
          {category.title}
        </span>
        {category.note && (
          <span className="mt-0.5 block text-xs leading-snug text-stone-500">
            {category.note}
          </span>
        )}
      </span>
      <ChevronIcon
        className={`h-5 w-5 shrink-0 text-stone-500 transition-transform duration-300 ${
          isOpen ? "rotate-180" : ""
        } ${collapsible ? "" : "opacity-0"}`}
      />
    </>
  );

  return (
    <section className="overflow-hidden rounded-2xl border border-stone-200/70 bg-white shadow-card">
      <h2 id={headerId} className="m-0">
        {collapsible ? (
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={isOpen}
            aria-controls={panelId}
            className={`${headerClass} cursor-pointer transition-colors hover:bg-stone-50/70`}
          >
            {headerInner}
          </button>
        ) : (
          <div className={`${headerClass} cursor-default`}>{headerInner}</div>
        )}
      </h2>

      <div
        id={panelId}
        inert={!isOpen}
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-4 pb-4 sm:px-5">
            <div
              className="grid gap-x-3"
              style={{ gridTemplateColumns: gridTemplate }}
            >
              {twoCol && (
                <>
                  <div aria-hidden />
                  <div
                    aria-hidden
                    className="pb-2 text-right text-[10px] font-semibold uppercase tracking-wide text-stone-600 sm:text-[11px]"
                  >
                    {category.columns[0]}
                  </div>
                  <div
                    aria-hidden
                    className="pb-2 text-right text-[10px] font-semibold uppercase tracking-wide text-stone-600 sm:text-[11px]"
                  >
                    {category.columns[1]}
                  </div>
                </>
              )}

              {services.map((service, index) => {
                const isLast = index === services.length - 1;
                const cellBorder = isLast ? "" : "border-b border-stone-100";
                return (
                  <Fragment key={`${category.id}-${index}`}>
                    <div
                      className={`min-w-0 break-words py-2.5 pr-2 text-sm leading-snug text-stone-700 sm:text-[15px] ${cellBorder}`}
                    >
                      <Highlight text={service.name} query={query} />
                    </div>
                    <div
                      className={`whitespace-nowrap py-2.5 text-right font-semibold tabular-nums text-ink ${cellBorder} ${
                        twoCol ? "text-xs sm:text-sm" : "text-sm sm:text-[15px]"
                      }`}
                    >
                      {twoCol && (
                        <span className="sr-only">{category.columns[0]}: </span>
                      )}
                      {formatPrice(service.prices[0], currency)}
                    </div>
                    {twoCol && (
                      <div
                        className={`whitespace-nowrap py-2.5 text-right text-xs font-semibold tabular-nums text-ink sm:text-sm ${cellBorder}`}
                      >
                        <span className="sr-only">{category.columns[1]}: </span>
                        {formatPrice(
                          service.prices[1] ?? service.prices[0],
                          currency
                        )}
                      </div>
                    )}
                  </Fragment>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
