"use client";

import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { useState } from "react";

import { Button } from "@/components/base/button";
import { Section } from "@/components/ui/section";
import { cn } from "@/lib/utils";

import type { NewsItem } from "./news-card";
import { NewsCard } from "./news-card";

const ITEMS_PER_PAGE = 9;

export const AllNews = ({
  items,
  categories,
}: {
  items: NewsItem[];
  categories: readonly string[];
}) => {
  const [activeCategory, setActiveCategory] = useState("Все");
  const [currentPage, setCurrentPage] = useState(1);

  const filtered =
    activeCategory === "Все"
      ? items
      : items.filter((item) => item.category === activeCategory);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const paginated = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setCurrentPage(1);
  };

  return (
    <Section className="py-10">
      <h2 className="mb-6 text-2xl font-semibold text-foreground laptop:text-[32px] laptop:leading-[40px]">
        Все новости
      </h2>

      {/* Category filter tabs */}
      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <Button
            key={cat}
            variant={activeCategory === cat ? "default" : "secondary"}
            className={cn(
              "rounded-lg px-4 py-2 text-sm font-medium",
              activeCategory === cat &&
                "bg-primary text-primary-foreground hover:bg-primary/90",
            )}
            onClick={() => handleCategoryChange(cat)}
          >
            {cat}
          </Button>
        ))}
      </div>

      {/* News grid */}
      <div className="grid grid-cols-1 gap-6 phone:grid-cols-2 laptop:grid-cols-3">
        {paginated.map((item) => (
          <NewsCard key={item.id} item={item} />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-2">
          <Button
            variant="outline"
            size="icon"
            className="rounded-lg"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
          >
            <IconChevronLeft className="size-4" />
          </Button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <Button
              key={page}
              variant={currentPage === page ? "default" : "outline"}
              size="icon"
              className="rounded-lg"
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </Button>
          ))}

          <Button
            variant="outline"
            size="icon"
            className="rounded-lg"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
          >
            <IconChevronRight className="size-4" />
          </Button>
        </div>
      )}

      <div className="mt-10 grid gap-2 tablet:hidden">
        <Button size="lg" className="w-full">
          Показать ещё
        </Button>

        <Button
          variant="ghost"
          size="lg"
          className="w-full"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          Вернуться наверх
        </Button>
      </div>
    </Section>
  );
};
