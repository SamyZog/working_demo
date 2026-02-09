import { formatDistanceToNow } from "date-fns";
import Image from "next/image";
import Link from "next/link";

import { Separator } from "@/components/base/separator";
import { Section } from "@/components/ui/section";
import { paths } from "@/constants/paths";

import type { NewsItem } from "./news-card";

export const NewsHero = ({
  featured,
  popular,
}: {
  featured: NewsItem;
  popular: NewsItem[];
}) => (
  <Section className="py-0 pt-6">
    <div className="grid grid-cols-1 items-start gap-6 laptop:grid-cols-[1fr_360px]">
      {/* Featured article */}
      <Link
        href={paths.news.id(featured.id)}
        className="group flex flex-col overflow-hidden rounded-2xl bg-card"
      >
        <div className="relative aspect-video w-full overflow-hidden rounded-t-3xl bg-muted">
          <Image
            src={featured.image}
            alt={featured.title}
            fill
            sizes="(max-width: 1200px) 100vw, 66vw"
            className="object-cover transition-transform duration-300"
            priority
          />
        </div>

        <div className="flex flex-col gap-2 bg-muted p-6">
          <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <span>{featured.category}</span>
            <span>·</span>
            <span>{featured.source}</span>
          </div>

          <p className="text-xl font-semibold text-foreground transition-colors group-hover:text-primary laptop:text-2xl">
            {featured.title}
          </p>

          <span className="text-sm font-medium text-muted-foreground">
            {formatDistanceToNow(featured.publishedAt, {
              addSuffix: true,
            }).replace("около ", "")}
          </span>
        </div>
      </Link>

      {/* Popular sidebar */}
      <div className="flex flex-col gap-4 rounded-2xl bg-muted p-6">
        <h3 className="text-lg font-semibold text-foreground">Популярное</h3>

        <Separator />

        <ol className="flex flex-col gap-4">
          {popular.map((item) => (
            <li key={item.id}>
              <Link
                href={paths.news.id(item.id)}
                className="group flex items-center gap-3"
              >
                <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-card">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="64px"
                    className="object-cover transition-transform"
                  />
                </div>

                <div className="flex flex-col justify-between">
                  <p className="line-clamp-2 text-sm font-medium text-foreground transition-colors group-hover:text-primary">
                    {item.title}
                  </p>

                  <span className="text-sm font-medium text-muted-foreground">
                    {formatDistanceToNow(item.publishedAt, {
                      addSuffix: true,
                    }).replace("около ", "")}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </div>
  </Section>
);
