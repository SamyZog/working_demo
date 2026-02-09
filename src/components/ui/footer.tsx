import { IconBrandTelegram, IconBrandVk } from "@tabler/icons-react";

import { Logo } from "@/components/ui/logo";

import { Button } from "../base/button";
import { Separator } from "../base/separator";

const FOOTER_LINKS = {
  company: {
    title: "Компания",
    links: [
      { label: "О нас", href: "#" },
      { label: "Фонды", href: "#" },
      { label: "Управ. компании", href: "#" },
      { label: "Контакты", href: "#" },
    ],
  },
  investors: {
    title: "Для инвесторов",
    links: [
      { label: "Оставить заявку", href: "#" },
      { label: "Обучение", href: "#" },
      { label: "Вопросы", href: "#" },
    ],
  },
  managementCompanies: {
    title: "Для фондов и УК",
    links: [
      { label: "Оставить заявку", href: "#" },
      { label: "Вопросы", href: "#" },
    ],
  },
} as const;

export const Footer = () => {
  return (
    <footer className="bg-muted px-4 py-16">
      <div className="mx-auto w-full max-w-laptop">
        <div className="grid grid-cols-2 gap-6">
          <div className="grid gap-8">
            <Logo />

            <div className="*:text-muted-foreground">
              <p>
                Для инвесторов:{" "}
                <a className="text-primary" href="mailto:hello@zpifs.ru">
                  hello@zpifs.ru
                </a>
              </p>

              <p>
                Для фондов и УК:{" "}
                <a className="text-primary" href="mailto:hellofund@zpifs.ru">
                  hellofund@zpifs.ru
                </a>
              </p>

              <p>
                Сотрудничество и реклама:{" "}
                <a className="text-primary" href="mailto:info@zpifs.ru">
                  info@zpifs.ru
                </a>
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Button
                size="icon"
                variant="outline"
                className="bg-foreground text-background"
              >
                <IconBrandTelegram stroke={2} />
              </Button>

              <Button
                size="icon"
                variant="outline"
                className="bg-foreground text-background"
              >
                <IconBrandVk stroke={2} />
              </Button>
            </div>
          </div>

          <div className="hidden grid-cols-3 items-start gap-4 laptop:grid">
            {Object.entries(FOOTER_LINKS).map(([key, value]) => (
              <div key={key} className="grid gap-4">
                <div className="text-lg font-medium">{value.title}</div>
                <ol className="*:text-muted-foreground">
                  {value.links.map((link) => (
                    <li key={link.href + link.label}>{link.label}</li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-wrap items-center justify-between gap-6 text-sm *:text-muted-foreground laptop:grid laptop:grid-cols-2 laptop:gap-4">
          <div className="order-last phone:order-first">© 2025 ZPIFS</div>

          <div className="grid flex-wrap items-center justify-between gap-4 phone:flex">
            <a href="/privacy">Политика конфиденциальности</a>
            <a href="/privacy">Юридическая информация</a>
            <a href="/privacy">Реквизиты</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
