import { IconStarFilled, IconUserCheck } from "@tabler/icons-react";
import Link from "next/link";

import { paths } from "@/constants/paths";
import { cn } from "@/lib/utils";

export const FundCard = ({
  id,
  rating,
  score,
  yieldValue,
  yieldLabel,
  sharePrice,
  assetPrice,
  assetType,
  name,
  company,
  className,
}: {
  id: string;
  rating: string;
  score: number;
  yieldValue: string;
  yieldLabel: string;
  sharePrice: string;
  assetPrice: string;
  assetType: string;
  name: string;
  company: string;
  className?: string;
}) => {
  return (
    <div className={cn("relative rounded-3xl bg-muted p-1", className)}>
      <Link href={paths.funds.id(id)} className="absolute inset-0" />

      <div className="flex items-center gap-2 px-3 py-3 text-sm font-medium">
        <div className="rounded-md border border-card bg-card px-3 py-1">
          {rating}
        </div>
        <div className="rounded-md border border-card bg-card p-1 px-3">
          <IconUserCheck className="size-4" />
        </div>

        <div className="ml-auto flex items-center gap-2 rounded-md border border-card bg-card px-2 py-1">
          <IconStarFilled className="size-4" />

          {score}
        </div>
      </div>

      <div className="rounded-2xl bg-card p-3">
        <div>
          <p className="mb-4 text-2xl leading-none font-semibold text-foreground">
            {name}
          </p>
          <p className="text-sm leading-none font-medium text-muted-foreground">
            {company}
          </p>
        </div>

        <div className="my-6">
          <p className="mb-1 text-[40px] font-bold text-primary">
            {yieldValue}
          </p>
          <div className="border-l-2 border-primary pl-2">{yieldLabel}</div>
        </div>

        <ul className="flex flex-col gap-1 [&_span]:font-bold">
          <li>
            Цена пая: <span className="text-foreground">{sharePrice}</span>
          </li>
          <li>
            Стоимость актива:{" "}
            <span className="text-foreground">{assetPrice}</span>
          </li>
          <li>
            Тип актива: <span className="text-foreground">{assetType}</span>
          </li>
        </ul>
      </div>
    </div>
  );
};
