import Image from "next/image";
import Link from "next/link";

import { paths } from "@/constants/paths";

interface RelatedArticle {
  id: string;
  title: string;
  image: string;
}

const RELATED_ARTICLES: RelatedArticle[] = [
  {
    id: "1",
    title: "ЗПИФ как оптимальный способ вложения",
    image: "/images/news-mock.png",
  },
  {
    id: "1",
    title: "Развитие рынка коллективных инвестиций в коммерческую недвижимость",
    image: "/images/news-mock.png",
  },
];

export const ArticleSidebar = () => (
  <aside className="flex min-w-[320px] flex-col rounded-2xl bg-muted p-6">
    {/* Related Articles */}
    <h3 className="mb-4 text-lg font-semibold text-foreground">
      Смотрите также
    </h3>

    <div className="flex flex-row gap-6 *:flex-1 laptop:flex-col">
      {RELATED_ARTICLES.map((article) => (
        <Link key={article.id} href={paths.news.id(article.id)}>
          <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-lg bg-card">
            <Image
              src={article.image}
              alt={article.title}
              fill
              className="object-cover transition-transform"
            />
          </div>

          <p className="my-2 line-clamp-2 text-lg font-bold text-foreground">
            {article.title}
          </p>
        </Link>
      ))}
    </div>
  </aside>
);
