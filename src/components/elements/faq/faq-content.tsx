"use client";

import { IconPlus } from "@tabler/icons-react";
import { useState } from "react";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/base/collapsible";
import { Section } from "@/components/ui/section";
import { cn } from "@/lib/utils";

import type { FaqItem } from "./mock-data";

export const FaqContent = ({
  items,
  categories,
}: {
  items: FaqItem[];
  categories: readonly string[];
}) => {
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  const filtered =
    activeCategory === "Все категории"
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <Section className="py-8 tablet:py-12">
      <div className="grid grid-cols-1 items-start gap-8 tablet:grid-cols-[1fr_300px]">
        {/* Category sidebar — mobile/tablet: top, desktop: right (order-last) */}
        <CategorySidebar
          categories={categories}
          active={activeCategory}
          onSelect={setActiveCategory}
        />

        {/* FAQ accordion */}
        <div className="order-last flex flex-col gap-3 tablet:order-first">
          {filtered.map((item) => (
            <FaqAccordionItem key={item.question} item={item} />
          ))}

          {filtered.length === 0 && (
            <p className="py-8 text-center text-muted-foreground">
              В данной категории пока нет вопросов.
            </p>
          )}
        </div>
      </div>
    </Section>
  );
};

const FaqAccordionItem = ({ item }: { item: FaqItem }) => (
  <Collapsible>
    <CollapsibleTrigger className="flex w-full items-center justify-between gap-4 rounded-xl bg-muted p-5 text-left text-xl font-bold text-foreground shadow-[0_1px_3px_0_rgba(0,0,0,0.04)] duration-300 data-panel-open:rounded-b-none data-panel-open:duration-0 data-panel-open:[&_svg]:rotate-45">
      <span>{item.question}</span>

      <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-card text-muted-foreground">
        <IconPlus
          data-icon="plus"
          className="size-5 text-primary duration-300"
        />
      </div>
    </CollapsibleTrigger>

    <CollapsibleContent>
      <div className="rounded-b-xl bg-muted p-1">
        <div className="rounded-xl bg-card p-5">
          {item.answer.split("\n\n").map((paragraph, i) => (
            <p key={i} className={cn("leading-6", i > 0 && "mt-3")}>
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </CollapsibleContent>
  </Collapsible>
);

const CategorySidebar = ({
  categories,
  active,
  onSelect,
}: {
  categories: readonly string[];
  active: string;
  onSelect: (cat: string) => void;
}) => (
  <nav className="order-first rounded-xl p-2 shadow-2xl shadow-muted tablet:order-last">
    <ul className="flex flex-col gap-1">
      {categories.map((cat) => (
        <li key={cat}>
          <button
            onClick={() => onSelect(cat)}
            className={cn(
              "w-full rounded-lg px-3 py-2 text-left text-sm font-medium duration-300",
              active === cat
                ? "bg-primary text-primary-foreground"
                : "text-foreground hover:bg-muted",
            )}
          >
            {cat}
          </button>
        </li>
      ))}
    </ul>
  </nav>
);
