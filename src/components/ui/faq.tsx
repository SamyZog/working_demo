"use client";

import { IconChevronDown, IconChevronRight } from "@tabler/icons-react";
import Link from "next/link";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/base/collapsible";
import { Section } from "@/components/ui/section";
import { paths } from "@/constants/paths";

const FAQ_ITEMS = [
  {
    question: "Как купить паи фонда?",
    answer:
      "Паи приобретаются через управляющую компанию или брокера после оформления документов. Процесс покупки доступен онлайн.",
  },
  {
    question: "Существуют ли налоговые льготы для владельцев ЗПИФ?",
    answer:
      "Налоговые льготы могут быть предусмотрены законодательством. Рекомендуется обратиться к налоговому консультанту для получения информации о конкретном фонде.",
  },
  {
    question: "Как получить налоговый вычет?",
    answer:
      "Налоговый вычет может быть получен в рамках действующего законодательства. Рекомендуется обратиться к налоговому консультанту для получения информации о конкретном фонде.",
  },
  {
    question: "Как мы коммуницируем с инвесторами?",
    answer:
      "Мы коммуницируем с инвесторами через личный кабинет и email. В случае необходимости, мы можем организовать встречу в офисе компании.",
  },
  {
    question: "Когда происходит первая выплата дохода?",
    answer:
      "Первая выплата дохода происходит после завершения строительства объекта недвижимости. Периодичность выплат зависит от условий фонда.",
  },
] as const;

export const Faq = () => {
  return (
    <Section className="px-0 *:rounded-4xl *:bg-muted *:py-8 *:pb-24 tablet:px-4">
      <h2 className="mb-8 px-4 text-left text-[24px] leading-[60px] font-semibold text-foreground phone:text-[40px] tablet:px-0 tablet:text-center laptop:text-[48px]">
        Частые вопросы инвесторов
      </h2>

      <div className="mx-auto flex max-w-tablet flex-col gap-4 px-4 laptop:max-w-[912px] laptop:px-0">
        {FAQ_ITEMS.map((item) => (
          <Collapsible key={item.question}>
            <CollapsibleTrigger className="flex w-full items-center justify-between rounded-xl bg-card p-4 text-left text-base font-medium text-foreground duration-300 data-panel-open:rounded-b-none data-panel-open:[&_svg]:rotate-180">
              {item.question}

              <IconChevronDown className="size-4 text-muted-foreground duration-150" />
            </CollapsibleTrigger>

            <CollapsibleContent>
              <div className="rounded-b-xl bg-card p-3">{item.answer}</div>
            </CollapsibleContent>
          </Collapsible>
        ))}

        <Link
          href={paths.faq.root}
          className="flex items-center gap-2 text-base font-medium text-primary"
        >
          Посмотреть все вопросы
          <IconChevronRight className="size-4" />
        </Link>
      </div>
    </Section>
  );
};
