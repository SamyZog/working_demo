import Link from "next/link";

import { Button } from "@/components/base/button";
import { FundCard } from "@/components/ui/fund-card";
import { Section } from "@/components/ui/section";
import { paths } from "@/constants/paths";
import { cn } from "@/lib/utils";

import type { Fund } from "../funds/funds-list";

const FUNDS: Fund[] = [
  {
    id: "1",
    name: "Московский Комфорт",
    rating: "AA",
    score: 64,
    yieldValue: "19,8%",
    yieldLabel: "16,5% после НДФЛ",
    sharePrice: "1 695 ₽",
    assetPrice: "1 062 ₽ млн.",
    assetType: "Жилая недвижимость",
    company: "Московский Комфорт",
  },
  {
    id: "2",
    name: "Северный Капитал",
    rating: "AAA",
    score: 62,
    yieldValue: "18,5%",
    yieldLabel: "16,5% после НДФЛ",
    sharePrice: "1 200 ₽",
    assetPrice: "850 ₽ млн.",
    assetType: "Жилая недвижимость",
    company: "Северный Капитал",
  },
  {
    id: "3",
    name: "Южный Горизонт",
    rating: "BBB",
    score: 71,
    yieldValue: "17,2%",
    yieldLabel: "16,5% после НДФЛ",
    sharePrice: "2 100 ₽",
    assetPrice: "1 062 ₽ млн.",
    assetType: "Жилая недвижимость",
    company: "Южный Горизонт",
  },
  {
    id: "4",
    name: "Восточный Комфорт",
    rating: "AA",
    score: 71,
    yieldValue: "17,2%",
    yieldLabel: "16,5% после НДФЛ",
    sharePrice: "2 100 ₽",
    assetPrice: "1 062 ₽ млн.",
    assetType: "Жилая недвижимость",
    company: "Восточный Комфорт",
  },
];

export const FundSelection = () => (
  <Section className="p-0 pt-0 tablet:px-4">
    <div className="mb-8 flex items-end justify-between">
      <h2 className="px-4 text-[24px] leading-[60px] font-semibold text-foreground phone:text-[40px] tablet:px-0 laptop:text-[48px]">
        Выберите фонд под ваши цели
      </h2>

      <Link
        href="#"
        className="hidden text-base font-medium text-primary laptop:block"
      >
        Посмотреть все фонды
      </Link>
    </div>

    <div className="grid grid-cols-1 gap-6 tablet:grid-cols-2 laptop:grid-cols-3">
      {FUNDS.map((fund, index) => (
        <FundCard
          key={fund.name}
          {...fund}
          className={cn(index === 3 && "block laptop:hidden")}
        />
      ))}
    </div>

    <div className="mt-8 flex justify-center laptop:hidden">
      <Button
        size="lg"
        className="w-full max-w-[300px]"
        nativeButton={false}
        render={<Link href={paths.funds.root}>Посмотреть все фонды</Link>}
      />
    </div>
  </Section>
);
