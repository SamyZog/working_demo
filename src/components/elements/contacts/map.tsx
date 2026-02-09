import {
  IconClock,
  IconExternalLink,
  IconMail,
  IconMapPin,
  IconPhone,
} from "@tabler/icons-react";
import Link from "next/link";

import { Section } from "@/components/ui/section";

const CONTACTS = [
  {
    icon: IconMapPin,
    label: "Павловская улица, 7",
    href: "",
  },
  {
    icon: IconClock,
    label: "График работы: пн-пт 10:00-19:00",
    href: "",
  },
  {
    icon: IconPhone,
    label: "+7 (495) 150 77 00",
    href: "tel:+74951507700",
  },
  {
    icon: IconMail,
    label: "welcome@zpifs.ru",
    href: "mailto:welcome@zpifs.ru",
  },
];

export const Map = () => {
  return (
    <Section className="py-8 tablet:py-12">
      <div className="relative aspect-768/600 w-full overflow-hidden rounded-3xl tablet:aspect-1200/600">
        <iframe
          src="https://yandex.ru/map-widget/v1/?azimuth=0.0034763777454553946&ll=37.628343%2C55.720221&mode=whatshere&whatshere%5Bpoint%5D=37.628041%2C55.719886&whatshere%5Bzoom%5D=17&z=19.17"
          className="h-full w-full"
        />
      </div>

      <div className="-mt-20 px-10">
        <div className="flex w-full max-w-tablet flex-col gap-11 rounded-3xl border-2 border-background bg-background/70 p-6 shadow-[0px_36px_92px_0px_rgba(192,183,179,0.2)] backdrop-blur-[10px]">
          <p className="text-[24px] font-bold text-foreground laptop:text-[36px]">
            Бизнес-центр «ПАВЛОВСКИЙ»
          </p>

          <div className="grid gap-4">
            {CONTACTS.map((contact) => (
              <div key={contact.label} className="flex items-center gap-4">
                <div className="rounded-full bg-primary/10 p-2 text-primary">
                  <contact.icon className="size-8" />
                </div>

                {contact.href ? (
                  <Link
                    href={contact.href}
                    className="text-lg font-medium laptop:text-[28px]"
                  >
                    {contact.label}
                  </Link>
                ) : (
                  <p className="text-lg font-medium laptop:text-[28px]">
                    {contact.label}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};
