import { formatDistanceToNow } from "date-fns";
import Image from "next/image";
import Link from "next/link";

import { Section } from "@/components/ui/section";
import { paths } from "@/constants/paths";

const MAIN_NEWS = {
  id: "1",
  category: "Аналитика",
  source: "РБК Недвижимость",
  title:
    "ЗПИФ как оптимальный способ вложения и механизм развития корпоративной культуры",
  timeAgo: new Date(2026, 1, 8).toISOString(),
};

const RELATED_NEWS = [
  {
    id: "2",
    category: "Аналитика",
    source: "РБК Недвижимость",
    title: "Рынок коммерческой недвижимости показал рост в III квартале",
    timeAgo: new Date(2026, 1, 5).toISOString(),
  },
  {
    id: "3",
    category: "Аналитика",
    source: "РБК Недвижимость",
    title: "Как выбрать ЗПИФ для инвестиций: практические советы",
    timeAgo: new Date(2026, 1, 3).toISOString(),
  },
  {
    id: "4",
    category: "Аналитика",
    source: "РБК Недвижимость",
    title: "Изменения в законодательстве о паевых фондах",
    timeAgo: new Date(2026, 0, 25).toISOString(),
  },
  {
    id: "5",
    category: "Аналитика",
    source: "РБК Недвижимость",
    title: "Обзор доходности ЗПИФов недвижимости за 2024 год",
    timeAgo: new Date(2025, 11, 25).toISOString(),
  },
] as const;

export const News = () => (
  <Section className="p-0 py-8 *:rounded-4xl *:bg-muted phone:*:py-8 phone:*:pb-24 tablet:p-4 tablet:py-16">
    <h2 className="mb-8 hidden text-center text-[48px] leading-[60px] font-semibold text-foreground phone:block">
      Новости
    </h2>

    <div className="mx-auto flex w-full max-w-tablet flex-col gap-6 rounded-3xl laptop:max-w-[912px] laptop:flex-row">
      {/* Main news card */}
      <div className="flex-1 rounded-3xl bg-card p-0 phone:p-6">
        <Link
          href={paths.news.id(MAIN_NEWS.id)}
          className="relative mb-6 block aspect-video w-full overflow-hidden rounded-t-3xl bg-muted phone:rounded-2xl laptop:aspect-404/320"
        >
          <Image
            src={"/images/news-mock.png"}
            alt={MAIN_NEWS.title}
            fill
            className="object-cover"
          />
        </Link>

        <div className="flex flex-col gap-3 p-6 pt-0">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Link href="#" className="text-base leading-[22px] font-medium">
              {MAIN_NEWS.category}
            </Link>

            <span className="text-muted-foreground">·</span>
            <Link
              href={paths.news.id(MAIN_NEWS.id)}
              className="text-base leading-[22px] font-medium"
            >
              {MAIN_NEWS.source}
            </Link>
          </div>

          <Link
            href={paths.news.id(MAIN_NEWS.id)}
            className="text-xl leading-[27px] font-semibold text-foreground"
          >
            {MAIN_NEWS.title}
          </Link>

          <span className="text-base font-medium text-muted-foreground">
            {formatDistanceToNow(MAIN_NEWS.timeAgo, {
              addSuffix: true,
            }).replace("около", "")}
          </span>
        </div>
      </div>

      {/* Related news sidebar */}
      <div className="flex flex-1 flex-col rounded-3xl bg-card p-6">
        <ol className="flex flex-col gap-4">
          {RELATED_NEWS.map((item) => (
            <li key={item.title} className="flex items-start gap-3">
              <Link
                href={paths.news.id(item.id)}
                className="relative hidden size-24 shrink-0 overflow-hidden rounded-lg bg-muted laptop:block"
              >
                <Image
                  src={"/images/news-mock.png"}
                  alt={item.title}
                  fill
                  sizes="20vw"
                  className="object-cover"
                />
              </Link>
              <div className="flex flex-col gap-1">
                <Link
                  href={paths.news.id(item.id)}
                  className="text-sm font-medium text-foreground"
                >
                  {item.title}
                </Link>

                <span className="text-sm font-medium text-muted-foreground">
                  {formatDistanceToNow(item.timeAgo, {
                    addSuffix: true,
                  }).replace("около", "")}
                </span>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-4 border-t border-border pt-6">
          <Link href="#" className="text-base font-bold">
            Смотреть все
          </Link>
        </div>
      </div>
    </div>
  </Section>
);
