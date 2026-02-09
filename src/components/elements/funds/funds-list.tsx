"use client";

import { IconLayoutGrid, IconSearch, IconTable } from "@tabler/icons-react";
import { useState } from "react";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/base/combobox";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/base/input-group";
import { Toggle } from "@/components/base/toggle";
import { FundCard } from "@/components/ui/fund-card";
import { cn } from "@/lib/utils";

const FILTER_NAMES = [
  "Сортировка",
  "Стоимость пая",
  "Доступность",
  "Еще фильтры",
];

export type Fund = {
  id: string;
  name: string;
  rating: string;
  score: number;
  yieldValue: string;
  yieldLabel: string;
  sharePrice: string;
  assetPrice: string;
  assetType: string;
  company: string;
};

export const FUNDS_LIST: Fund[] = [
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
  {
    id: "5",
    name: "Западный Комфорт",
    rating: "AA",
    score: 71,
    yieldValue: "17,2%",
    yieldLabel: "16,5% после НДФЛ",
    sharePrice: "2 100 ₽",
    assetPrice: "1 062 ₽ млн.",
    assetType: "Жилая недвижимость",
    company: "Западный Комфорт",
  },
  {
    id: "6",
    name: "Северный Комфорт",
    rating: "AA",
    score: 71,
    yieldValue: "17,2%",
    yieldLabel: "16,5% после НДФЛ",
    sharePrice: "2 100 ₽",
    assetPrice: "1 062 ₽ млн.",
    assetType: "Жилая недвижимость",
    company: "Северный Комфорт",
  },
  {
    id: "7",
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
  {
    id: "8",
    name: "Западный Комфорт",
    rating: "AA",
    score: 71,
    yieldValue: "17,2%",
    yieldLabel: "16,5% после НДФЛ",
    sharePrice: "2 100 ₽",
    assetPrice: "1 062 ₽ млн.",
    assetType: "Жилая недвижимость",
    company: "Западный Комфорт",
  },
  {
    id: "9",
    name: "Северный Комфорт",
    rating: "AA",
    score: 71,
    yieldValue: "17,2%",
    yieldLabel: "16,5% после НДФЛ",
    sharePrice: "2 100 ₽",
    assetPrice: "1 062 ₽ млн.",
    assetType: "Жилая недвижимость",
    company: "Северный Комфорт",
  },
  {
    id: "10",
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
  {
    id: "11",
    name: "Западный Комфорт",
    rating: "AA",
    score: 71,
    yieldValue: "17,2%",
    yieldLabel: "16,5% после НДФЛ",
    sharePrice: "2 100 ₽",
    assetPrice: "1 062 ₽ млн.",
    assetType: "Жилая недвижимость",
    company: "Западный Комфорт",
  },
  {
    id: "12",
    name: "Северный Комфорт",
    rating: "AA",
    score: 71,
    yieldValue: "17,2%",
    yieldLabel: "16,5% после НДФЛ",
    sharePrice: "2 100 ₽",
    assetPrice: "1 062 ₽ млн.",
    assetType: "Жилая недвижимость",
    company: "Северный Комфорт",
  },
];

export const FundsList = ({ funds }: { funds: Fund[] }) => {
  const [displayType, setDisplayType] = useState<"grid" | "list">("grid");

  const displayTypeToggle = (
    <Toggle
      variant="outline"
      pressed={displayType === "list"}
      onPressedChange={(pressed) => setDisplayType(pressed ? "list" : "grid")}
    >
      {displayType === "grid" && <IconTable className="size-6" />}
      {displayType === "list" && <IconLayoutGrid className="size-6" />}
    </Toggle>
  );

  return (
    <div className="-mt-96">
      <div className="mb-8 flex items-center rounded-3xl border-2 border-background bg-linear-to-r from-background from-80% to-background/50 p-4 shadow-[0px_36px_92px_0px_rgba(192,183,179,0.2)] backdrop-blur-[10px]">
        <div className="hidden min-[900px]:flex">{displayTypeToggle}</div>

        <div className="flex flex-1 items-center gap-2 divide-x">
          {FILTER_NAMES.map((filter) => (
            <div key={filter} className="px-2 pl-1">
              <Combobox items={[]}>
                <ComboboxInput
                  placeholder={filter}
                  className="w-full border-0"
                />
                <ComboboxContent>
                  <ComboboxEmpty>Ничего не найдено</ComboboxEmpty>
                  <ComboboxList>
                    {(item) => (
                      <ComboboxItem key={item} value={item}>
                        {item}
                      </ComboboxItem>
                    )}
                  </ComboboxList>
                </ComboboxContent>
              </Combobox>
            </div>
          ))}

          <div className="ml-auto w-full max-w-[300px]">
            <InputGroup className="">
              <InputGroupAddon>
                <IconSearch />
              </InputGroupAddon>

              <InputGroupInput placeholder="Поиск по названию фонда" />
            </InputGroup>
          </div>
        </div>
      </div>

      <div
        className={cn(
          "grid grid-cols-1 gap-6 tablet:grid-cols-2 laptop:grid-cols-3",
          displayType !== "grid" && "min-[900px]:hidden",
        )}
      >
        {funds.map((fund) => (
          <FundCard key={fund.name} {...fund} />
        ))}
      </div>

      <div
        className={cn(
          "isolate hidden rounded-3xl bg-muted p-1 min-[900px]:block",
          displayType !== "list" && "min-[900px]:hidden",
        )}
      >
        <div className="grid grid-cols-7 gap-4 p-3 text-sm font-medium">
          <div>Название</div>
          <div>Управляющая компания</div>
          <div>Доходность</div>
          <div>Цена пая</div>
          <div>Стоимость актива (млн. ₽)</div>
          <div>Тип актива</div>
          <div>Оценка</div>
        </div>

        <div className="rounded-3xl bg-card p-1">
          {funds.map((fund) => (
            <div key={fund.id} className="grid grid-cols-7 gap-4 p-3 text-sm">
              <div className="font-medium">{fund.name}</div>
              <div>{fund.company}</div>
              <div>
                <span className="font-medium">{fund.yieldValue}</span>
                <span className="block text-xs text-muted-foreground">
                  {fund.yieldLabel}
                </span>
              </div>
              <div>{fund.sharePrice}</div>
              <div>{fund.assetPrice}</div>
              <div>{fund.assetType}</div>
              <div>{fund.score}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
