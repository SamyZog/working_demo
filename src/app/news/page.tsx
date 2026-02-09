import {
  ALL_NEWS,
  AllNews,
  FEATURED_NEWS,
  FRESH_NEWS,
  FreshNews,
  NEWS_CATEGORIES,
  NewsHero,
  POPULAR_NEWS,
} from "@/components/elements/news-listing";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Section } from "@/components/ui/section";

const NewsPage = () => (
  <>
    <Section className="pt-6 pb-0">
      <Breadcrumbs />
    </Section>

    <Section className="pt-8 pb-0">
      <h1 className="text-[28px] leading-[36px] font-bold text-foreground phone:text-[36px] phone:leading-[44px] laptop:text-[48px] laptop:leading-[56px]">
        Новости из мира инвестиций
      </h1>
    </Section>

    <NewsHero featured={FEATURED_NEWS} popular={POPULAR_NEWS} />

    <FreshNews items={FRESH_NEWS} />

    <AllNews items={ALL_NEWS} categories={NEWS_CATEGORIES} />
  </>
);

export default NewsPage;
