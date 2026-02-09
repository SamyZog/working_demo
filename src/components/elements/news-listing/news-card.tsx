import { formatDistanceToNow } from "date-fns";
import Image from "next/image";
import Link from "next/link";

import { paths } from "@/constants/paths";
import { cn } from "@/lib/utils";

export interface NewsItem {
  id: string;
  title: string;
  category: string;
  source: string;
  image: string;
  publishedAt: string;
}

export const NewsCard = ({
  item,
  className,
}: {
  item: NewsItem;
  className?: string;
}) => (
  <Link
    href={paths.news.id(item.id)}
    className={cn(
      "group flex flex-col overflow-hidden rounded-2xl bg-muted",
      className,
    )}
  >
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-muted">
      <Image
        src={item.image}
        alt={item.title}
        fill
        sizes="(max-width: 576px) 100vw, (max-width: 768px) 50vw, 33vw"
        className="object-cover transition-transform duration-300"
      />
    </div>

    <div className="flex flex-col gap-2 p-4 pt-3">
      <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
        <span>{item.category}</span>
        <span>·</span>
        <span>{item.source}</span>
      </div>

      <p className="text-base font-semibold text-foreground transition-colors group-hover:text-primary">
        {item.title}
      </p>

      <span className="text-sm font-medium text-muted-foreground">
        {formatDistanceToNow(item.publishedAt, { addSuffix: true }).replace(
          "около ",
          "",
        )}
      </span>
    </div>
  </Link>
);
