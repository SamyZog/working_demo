"use client";

import { IconMenu2, IconX } from "@tabler/icons-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Logo } from "@/components/ui/logo";
import { paths } from "@/constants/paths";
import { cn } from "@/lib/utils";

import { Button } from "../base/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "../base/drawer";
import { Section } from "./section";

const NAV_LINKS = [
  { href: paths.funds.root, label: "Фонды" },
  { href: paths.managementCompanies.root, label: "Управляющие компании" },
  { href: paths.news.root, label: "Новости" },
  { href: paths.faq.root, label: "Вопросы" },
  { href: paths.education.root, label: "Обучение" },
  { href: paths.contacts.root, label: "Контакты" },
] as const;

export const Header = () => {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full bg-muted/95 px-4 py-4 backdrop-blur supports-backdrop-filter:bg-muted/95">
      <div className="mx-auto flex w-full max-w-laptop items-center justify-between">
        <Link
          href={paths.root}
          className="text-2xl font-extrabold text-foreground"
        >
          <Logo />
        </Link>

        <nav className="flex items-center gap-1 rounded-3xl">
          {NAV_LINKS.map(({ href, label }, index) => (
            <Button
              key={href}
              variant="ghost"
              nativeButton={false}
              className={cn(
                "hover:bg-primary hover:text-primary-foreground",
                "laptop:flex",
                "hidden",
                index < 3 && "tablet:flex",
                isActive(href) && "bg-primary text-primary-foreground",
              )}
              render={
                <Link key={href} href={href}>
                  {label}
                </Link>
              }
            />
          ))}
        </nav>

        <Drawer direction="top">
          <DrawerTrigger className="laptop:hidden">
            <IconMenu2 />
          </DrawerTrigger>

          <DrawerContent className="rounded-b-3xl">
            <DrawerHeader>
              <DrawerTitle className="m-0 p-0">
                <Section className="p-0 text-left *:flex *:items-center *:justify-between">
                  <Logo className="text-primary" />

                  <DrawerClose>
                    <IconX />
                  </DrawerClose>
                </Section>
              </DrawerTitle>
            </DrawerHeader>

            <DrawerFooter className="flex flex-col gap-2 p-4">
              <Section className="p-0">
                <nav className="flex flex-col gap-2">
                  {NAV_LINKS.map(({ href, label }, index) => (
                    <Link
                      key={href}
                      href={href}
                      className={cn(
                        "w-fit p-2 text-left text-xl font-medium",
                        index < 3 && "tablet:hidden",
                        isActive(href) && "text-primary",
                      )}
                    >
                      <DrawerClose>{label}</DrawerClose>
                    </Link>
                  ))}
                </nav>
              </Section>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </div>
    </header>
  );
};
