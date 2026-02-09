"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment } from "react";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/base/breadcrumb";
import { cn } from "@/lib/utils";

/** Map of URL segments to Russian labels. */
const SEGMENT_LABELS: Record<string, string> = {
  funds: "Фонды",
  "management-companies": "Управляющие компании",
  news: "Новости",
  about: "О нас",
  faq: "Частые вопросы инвесторов",
  education: "Обучение",
  contacts: "Контакты",
};

interface BreadcrumbsProps {
  /**
   * Override the label for the last breadcrumb segment.
   * Useful for dynamic pages (article title, fund name, etc.)
   * When not provided, the last segment is looked up in SEGMENT_LABELS
   * or displayed as-is.
   */
  title?: string;
  className?: string;
  itemClassName?: string;
  linkClassName?: string;
}

export const Breadcrumbs = ({
  title,
  className,
  itemClassName,
}: BreadcrumbsProps) => {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0) return null;

  return (
    <Breadcrumb className={className}>
      <BreadcrumbList>
        {/* Home */}
        <BreadcrumbItem>
          <BreadcrumbLink render={<Link href="/" className={itemClassName} />}>
            Главная
          </BreadcrumbLink>
        </BreadcrumbItem>

        {segments.map((segment, index) => {
          const href = "/" + segments.slice(0, index + 1).join("/");
          const isLast = index === segments.length - 1;
          const label =
            isLast && title
              ? title
              : (SEGMENT_LABELS[segment] ?? decodeURIComponent(segment));

          return (
            <Fragment key={href}>
              <BreadcrumbSeparator className={itemClassName} />

              <BreadcrumbItem>
                {isLast ? (
                  <BreadcrumbPage className={cn("line-clamp-1", itemClassName)}>
                    {label}
                  </BreadcrumbPage>
                ) : (
                  <BreadcrumbLink
                    render={<Link href={href} className={itemClassName} />}
                  >
                    {label}
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
};
