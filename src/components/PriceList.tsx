"use client";

import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { Category } from "@/lib/types";
import CategoryCard from "@/components/CategoryCard";
import { SearchIcon, CloseIcon } from "@/components/icons";

type Props = {
  categories: Category[];
  currency: string;
  notice?: ReactNode;
};

export default function PriceList({ categories, currency, notice }: Props) {
  const [query, setQuery] = useState("");
  const [openIds, setOpenIds] = useState<Set<string>>(
    () => new Set(categories.length > 0 ? [categories[0].id] : [])
  );

  const q = query.trim().toLowerCase();
  const isSearching = q.length > 0;

  const visible = useMemo(() => {
    if (!isSearching) {
      return categories.map((category) => ({
        category,
        services: category.services,
      }));
    }
    return categories
      .map((category) => ({
        category,
        services: category.services.filter((service) =>
          service.name.toLowerCase().includes(q)
        ),
      }))
      .filter((entry) => entry.services.length > 0);
  }, [categories, q, isSearching]);

  const matchCount = useMemo(
    () =>
      isSearching
        ? visible.reduce((sum, entry) => sum + entry.services.length, 0)
        : 0,
    [visible, isSearching]
  );

  function toggle(id: string) {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div>
      <div className="sticky top-16 z-20 -mx-4 mb-4 bg-canvas/95 px-4 py-3 backdrop-blur-sm sm:-mx-6 sm:px-6">
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-stone-500" />
          <input
            type="search"
            inputMode="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Пошук послуги…"
            aria-label="Пошук послуги"
            className="w-full rounded-full border border-stone-200 bg-white py-3 pl-11 pr-11 text-base text-ink shadow-sm outline-none transition-colors placeholder:text-stone-500 focus:border-accent-dark focus:ring-2 focus:ring-accent/40"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Очистити пошук"
              className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-700"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          )}
        </div>
        <p
          role="status"
          aria-live="polite"
          className={`px-1 text-xs text-stone-500 ${isSearching ? "mt-2" : ""}`}
        >
          {isSearching
            ? matchCount > 0
              ? `Знайдено послуг: ${matchCount}`
              : "Нічого не знайдено"
            : ""}
        </p>
      </div>

      {notice}

      {visible.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-white/50 px-6 py-12 text-center">
          <p className="text-sm text-stone-500">
            За запитом «{query.trim()}» нічого не знайдено.
          </p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="mt-3 text-sm font-medium text-accent-dark underline-offset-2 hover:underline"
          >
            Скинути пошук
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {visible.map(({ category, services }) => (
            <CategoryCard
              key={category.id}
              category={category}
              services={services}
              currency={currency}
              isOpen={isSearching || openIds.has(category.id)}
              collapsible={!isSearching}
              onToggle={() => toggle(category.id)}
              query={q}
            />
          ))}
        </div>
      )}
    </div>
  );
}
