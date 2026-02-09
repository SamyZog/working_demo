"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/base/carousel";
import { Section } from "@/components/ui/section";

import type { NewsItem } from "./news-card";
import { NewsCard } from "./news-card";

export const FreshNews = ({ items }: { items: NewsItem[] }) => (
  <Section className="py-10 *:rounded-3xl *:bg-muted *:p-1">
    <h2 className="p-4 text-[28px] font-semibold text-foreground laptop:text-[32px] laptop:leading-[40px]">
      Свежие новости
    </h2>

    <div className="rounded-2xl bg-card p-4">
      <Carousel opts={{ align: "start", loop: true }}>
        <CarouselContent>
          {items.map((item) => (
            <CarouselItem
              key={item.id}
              className="basis-[85%] tablet:basis-1/2 laptop:basis-1/3"
            >
              <NewsCard item={item} className="bg-card" />
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselNext className="-right-8 size-8" />
        <CarouselPrevious className="-left-8 size-8" />
      </Carousel>
    </div>
  </Section>
);
