import {
  ArticleContent,
  ArticleSidebar,
} from "@/components/elements/news-detail";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Section } from "@/components/ui/section";

const MOCK_ARTICLE = {
  id: "1",
  title: "Анализ рынка недвижимости в 2025 году в России: прогнозы и тренды",
  category: "Аналитика",
  source: "РБК Недвижимость",
  tags: ["Инвестиции", "Обучение", "Недвижимость"],
  image: "/images/news-mock.png",
  publishedAt: new Date(2026, 1, 2).toISOString(),
  toc: [
    {
      title: "Прогнозы развития рынка офисной недвижимости в России",
      anchor: "forecasts",
    },
    {
      title: "Рынок офисной недвижимости: драйвер спроса — дефицит предложения",
      anchor: "market-analysis",
    },
    {
      title: "Прогнозы по ключевым макрорегионам России",
      anchor: "regions",
    },
    {
      title: "Методы и инструменты в сфере офисной недвижимости России",
      anchor: "investments",
    },
  ],
  prevArticle: undefined,
  nextArticle: { id: "2", title: "Следующая статья" },
};

const NewsDetailPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;

  // In a real app, fetch article data by id
  const article = { ...MOCK_ARTICLE, id };

  return (
    <div className="pr-0 laptop:pr-4">
      {/* Breadcrumbs */}
      <Section className="pt-6 pb-0">
        <Breadcrumbs title={article.title} />
      </Section>

      {/* Article Layout */}
      <Section className="px-0 pt-6 tablet:px-4">
        <div className="grid grid-cols-1 items-start gap-6 laptop:grid-cols-[1fr_300px]">
          <ArticleContent article={article} />
          <ArticleSidebar />
        </div>
      </Section>
    </div>
  );
};

export default NewsDetailPage;
