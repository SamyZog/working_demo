"use client";

import Image from "next/image";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/base/carousel";
import { Section } from "@/components/ui/section";

import Chart1 from "../../../../public/images/charts/1.png";
import Chart2 from "../../../../public/images/charts/2.png";
import Chart3 from "../../../../public/images/charts/3.png";

const CHARTS = [
  {
    title:
      "Доходность от арендного потока в зависимости от стоимости пая в 2025 г.",
    type: "heatmap" as const,
    src: Chart2,
  },
  {
    title: "Доход от роста стоимости актива",
    type: "line" as const,
    src: Chart1,
  },
  {
    title: "Доход от роста стоимости актива",
    type: "bar" as const,
    src: Chart3,
  },
] as const;

export const FundCharts = () => {
  return (
    <Section className="hidden flex-col items-center bg-background px-0 pb-0 *:max-w-full laptop:flex">
      <Carousel
        opts={{
          startIndex: 1,
          align: "center",
          containScroll: "trimSnaps",
          loop: true,
        }}
        className="mx-auto my-12 max-w-[1600px]"
      >
        <div className="mx-auto flex w-full max-w-laptop items-end justify-between px-4">
          <h2 className="text-center text-[48px] leading-[60px] font-semibold text-foreground">
            Отслеживайте показатели фондов
          </h2>

          <div className="flex items-center gap-4">
            <CarouselPrevious className="static" />
            <CarouselNext className="static" />
          </div>
        </div>

        <CarouselContent className="mx-20 my-12">
          {CHARTS.map((chart, i) => (
            <CarouselItem
              key={chart.title + i}
              className="mb-40 max-w-[792px] basis-2/3"
            >
              <div className="relative grid h-full grid-cols-1 grid-rows-[1fr_auto] justify-between rounded-3xl bg-card p-6 shadow-[0px_36px_92px_0px_rgba(192,183,179,0.2)]">
                <p className="mb-4 text-2xl leading-[27px] font-semibold text-foreground">
                  {chart.title}
                </p>

                <div className="relative h-[274px] w-full">
                  <Image
                    src={chart.src}
                    alt={chart.title}
                    fill
                    sizes="50vw"
                    className="object-contain"
                  />
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </Section>
  );
};
