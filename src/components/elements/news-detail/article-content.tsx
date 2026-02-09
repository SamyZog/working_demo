"use client";

import {
  IconChevronLeft,
  IconChevronRight,
  IconClock,
  IconShare,
} from "@tabler/icons-react";
import { formatDistanceToNow } from "date-fns";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";

import { Badge } from "@/components/base/badge";
import { Separator } from "@/components/base/separator";
import { paths } from "@/constants/paths";
import { useClipboard } from "@/hooks/useClipboard";

interface ArticleData {
  id: string;
  title: string;
  category: string;
  source: string;
  tags: string[];
  image: string;
  publishedAt: string;
  toc: { title: string; anchor: string }[];
  prevArticle?: { id: string; title: string };
  nextArticle?: { id: string; title: string };
}

export const ArticleContent = ({ article }: { article: ArticleData }) => {
  const { copy } = useClipboard({
    onCopy: () =>
      toast.success("Ссылка скопирована", {
        duration: 2000,
        position: "top-center",
      }),
  });

  return (
    <div className="flex flex-col gap-6 rounded-b-3xl bg-muted">
      {/* Article Image */}
      <div className="relative aspect-video w-full overflow-hidden rounded-t-2xl bg-muted">
        <Image
          src={article.image}
          alt={article.title}
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="flex flex-col gap-6 p-6 tablet:p-12 tablet:pt-8">
        {/* Metadata */}
        <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <IconClock className="size-4" />
            {formatDistanceToNow(article.publishedAt, {
              addSuffix: true,
            }).replace("около ", "")}
          </span>

          <span>·</span>
          <span>{article.source}</span>
          <span>·</span>

          <button
            onClick={() => copy(window.location.href.toString())}
            className="ml-auto inline-flex items-center gap-1.5 text-primary transition-colors hover:text-primary/80"
          >
            <IconShare className="size-4" />
            Поделиться
          </button>
        </div>

        {/* Title */}
        <h1 className="text-[28px] leading-[36px] font-bold text-foreground laptop:text-[36px] laptop:leading-[44px]">
          {article.title}
        </h1>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {article.tags.map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="bg-black/10 px-3 py-1 text-sm font-medium"
            >
              {tag}
            </Badge>
          ))}
        </div>

        <Separator />

        {/* Table of Contents */}
        <div className="">
          <h3 className="mb-4 border-l-2 border-primary pl-2 text-lg font-semibold text-foreground">
            Содержание статьи
          </h3>
          <ol className="flex flex-col gap-2">
            {article.toc.map((item) => (
              <li key={item.anchor}>
                <a
                  href={`#${item.anchor}`}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                >
                  {item.title}{" "}
                  <IconChevronRight className="mb-0.5 inline size-3" />
                </a>
              </li>
            ))}
          </ol>
        </div>

        {/* Article Body */}
        <ArticleBody />

        {/* Prev/Next Navigation */}
        <div className="flex items-center justify-between border-t border-border pt-6">
          {article.prevArticle ? (
            <Link
              href={paths.news.id(article.prevArticle.id)}
              className="group flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <IconChevronLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
              Предыдущая статья
            </Link>
          ) : (
            <div />
          )}

          {article.nextArticle ? (
            <Link
              href={paths.news.id(article.nextArticle.id)}
              className="group flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Следующая статья
              <IconChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          ) : (
            <div />
          )}
        </div>
      </div>
    </div>
  );
};

const ArticleBody = () => (
  <article className="flex flex-col gap-6 text-base leading-7 font-normal text-foreground">
    <section id="forecasts">
      <h2 className="mb-4 text-2xl font-bold text-foreground">
        Прогнозы развития рынка офисной недвижимости в России
      </h2>
      <p className="text-muted-foreground">
        Давайте оценим перечень основных слагаемых стоимости комплекса
        центрального отопления на примере жилого дома. Основные факторы на рынке
        офисной недвижимости стремительно меняются. На протяжении нескольких
        последних лет отмечается тенденция к росту стоимости коммерческой
        недвижимости в крупных городах России.
      </p>
      <p className="mt-4 text-muted-foreground">
        По данным экспертов, к концу 2025 года ставка арендных платежей за офисы
        класса А и B+ в Москве достигнет 3-4% от стоимости за квартал. Для
        сравнения: в начале 2024 года этот показатель составлял около 2,5%.
        Существенное влияние на формирование цен оказывает дефицит качественных
        помещений в ключевых деловых районах города.
      </p>
    </section>

    <section id="market-analysis">
      <h2 className="mb-4 text-2xl font-bold text-foreground">
        Рынок офисной недвижимости: драйвер спроса — дефицит предложения
      </h2>
      <p className="text-muted-foreground">
        Объём ввода нового предложения по прогнозам экспертов, составит от 400
        до 500 тысяч квадратных метров, при этом более 70% будет сосредоточено в
        Московском регионе. В условиях ограниченного нового строительства и
        стабильного спроса цены на качественные офисные помещения продолжат
        расти.
      </p>
      <p className="mt-4 text-muted-foreground">
        Крупный и средний бизнес активно ищет площади, что подтверждается ростом
        числа заключённых предварительных договоров аренды. Складывается
        ситуация, при которой каждый третий запрос на офисные помещения остаётся
        неудовлетворённым из-за отсутствия подходящих вариантов.
      </p>
      <p className="mt-4 text-muted-foreground">
        Всё это формирует благоприятную среду для инвесторов, вкладывающих
        средства в фонды коммерческой недвижимости. ЗПИФы, ориентированные на
        офисный сегмент, демонстрируют устойчивую доходность на уровне 12-15%
        годовых, что существенно превышает доходность банковских депозитов.
      </p>
    </section>

    <section id="regions">
      <h2 className="mb-4 text-2xl font-bold text-foreground">
        Прогнозы по ключевым макрорегионам России
      </h2>
      <p className="text-muted-foreground">
        Помимо Москвы, активное развитие рынка офисной недвижимости наблюдается
        в Санкт-Петербурге, Казани, Екатеринбурге и Новосибирске. В этих городах
        отмечается рост спроса на качественные офисные площади, обусловленный
        развитием IT-сектора и сферы услуг.
      </p>
      <p className="mt-4 text-muted-foreground">
        В перспективе до 2026 года стоимость аренды качественных офисов в
        региональных центрах может увеличиться на 10-15%. При этом доходность
        инвестиций в коммерческую недвижимость этих городов остаётся на уровне
        московских показателей, а порог входа значительно ниже.
      </p>
    </section>

    <section id="investments">
      <h2 className="mb-4 text-2xl font-bold text-foreground">
        Методы и инструменты в сфере офисной недвижимости России
      </h2>
      <p className="text-muted-foreground">
        Инвестирование в коммерческую недвижимость через ЗПИФы остаётся одним из
        наиболее доступных и надёжных способов получения дохода от арендных
        платежей. Управляющие компании берут на себя все вопросы, связанные с
        поиском арендаторов, обслуживанием объектов и юридическим сопровождением
        сделок.
      </p>
      <p className="mt-4 text-muted-foreground">
        Средняя доходность ЗПИФов недвижимости за последние три года составила
        около 13% годовых, что делает этот инструмент привлекательным как для
        начинающих, так и для опытных инвесторов. Минимальный порог входа в
        большинство фондов начинается от 100 000 рублей.
      </p>
    </section>
  </article>
);
