import { IconBrandTelegram } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";

import { Section } from "@/components/ui/section";

export const Newsletter = () => (
  <Section className="px-0 py-0 *:flex *:items-center *:justify-between *:gap-4 *:rounded-3xl *:bg-muted *:p-12 tablet:px-4 laptop:py-16">
    <div className="flex flex-col gap-6">
      <p className="text-[28px] leading-tight font-semibold text-foreground laptop:text-[48px]">
        Мы собираем и публикуем интересные новости в сфере ЗПИФ в России
      </p>

      <Link
        href="#"
        className="mt-auto inline-flex w-full items-center justify-center gap-4 rounded-xl border-2 border-primary/55 bg-linear-to-r from-primary/90 to-primary/54 px-6 py-4 text-xl font-semibold text-primary-foreground backdrop-blur-sm transition-opacity hover:opacity-90 tablet:w-fit"
      >
        <IconBrandTelegram className="size-6" />
        Подписаться на Telegram-канал
      </Link>
    </div>

    <div className="hidden size-[200px] shrink-0 items-center justify-center rounded-2xl border-2 border-border bg-card tablet:flex laptop:size-[300px]">
      <div className="relative aspect-square size-full">
        <Image src={"/images/QR.png"} alt="QR-code" fill sizes="30vw" />
      </div>
    </div>
  </Section>
);
