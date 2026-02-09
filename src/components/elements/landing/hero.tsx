import { IconBuilding, IconDatabase, IconUser } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { Section } from "@/components/ui/section";
import { paths } from "@/constants/paths";

import heroImage from "../../../../public/images/bg-home.png";

export const Hero = () => (
  <Section className="relative bg-muted">
    <div className="relative">
      <div className="absolute top-1/4 -right-96 hidden aspect-video w-[1130px] min-[1000px]:block">
        <Image
          src={heroImage}
          alt="3D building illustration"
          className="h-full rounded-3xl object-cover"
          loading="eager"
        />
      </div>

      <div className="flex flex-col gap-12">
        <h1 className="z-10 max-w-laptop text-[36px] leading-[44px] font-bold text-foreground laptop:text-[60px] laptop:leading-[72px]">
          Инвестируйте в недвижимость
          <br />
          через ЗПИФы <span className="hidden tablet:inline">— просто,</span>
          <br className="tablet:hidden" />
          <span className="hidden tablet:block">выгодно, безопасно.</span>
        </h1>

        <p className="z-10 max-w-[660px] text-xl leading-8 font-normal text-foreground">
          Первый в России агрегатор закрытых паевых фондов недвижимости.
          <br />
          Все фонды, рейтинги, отзывы и аналитика в одном месте.
        </p>
      </div>

      <div className="z-10 mt-16 flex flex-col gap-4 pb-10 min-[1000px]:pb-0 phone:flex-row">
        <Link
          href={paths.education.root}
          className="z-10 order-2 flex w-full items-center justify-center rounded-xl border-2 border-border bg-secondary px-10 py-4 text-xl font-semibold text-primary transition-colors hover:bg-border phone:order-0 phone:w-[260px] phone:text-secondary-foreground"
        >
          Что такое ЗПИФ?
        </Link>

        <Link
          href={paths.funds.root}
          className="z-10 flex w-full items-center justify-center rounded-xl border-2 border-primary/55 bg-linear-to-r from-primary/90 to-primary/54 px-10 py-4 text-xl font-semibold text-primary-foreground backdrop-blur-sm transition-opacity hover:opacity-90 phone:w-[260px]"
        >
          Выбрать фонд
        </Link>
      </div>
    </div>

    <div className="-mx-4 -mt-40 mb-20 overflow-hidden rounded-3xl min-[1000px]:hidden phone:mx-0 phone:-mt-20">
      <div className="-mb-10 aspect-video h-80 w-[200vw] -translate-x-1/4 overflow-hidden rounded-3xl">
        <Image
          src={heroImage}
          alt="3D building illustration"
          className="h-full object-cover"
          loading="eager"
        />
      </div>
    </div>

    <div className="z-10 mx-auto grid max-w-phone gap-6 min-[1000px]:mt-56 min-[1000px]:max-w-none min-[1000px]:grid-cols-3">
      <StatsCard
        value="250 фондов"
        description="представлено на нашей платформе"
        icon={<IconDatabase size={24} className="text-muted-foreground" />}
      />
      <StatsCard
        value="Более 135 тысяч"
        description="пайщиков инвестируют вместе с нами"
        icon={<IconUser size={24} className="text-muted-foreground" />}
      />
      <StatsCard
        value="30+ УК"
        description="доверяют размещение своих фондов у нас"
        icon={<IconBuilding size={24} className="text-muted-foreground" />}
      />
    </div>
  </Section>
);

const StatsCard = ({
  value,
  description,
  icon,
}: {
  value: string;
  description: string;
  icon: ReactNode;
}) => (
  <div className="flex flex-col gap-11 rounded-3xl border-2 border-background bg-background/70 p-6 shadow-[0px_36px_92px_0px_rgba(192,183,179,0.2)] backdrop-blur-[10px]">
    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
      {icon}
    </div>
    <div className="flex flex-col gap-2">
      <p className="text-[28px] font-semibold text-foreground">{value}</p>
      <p className="text-xl font-medium text-muted-foreground opacity-90">
        {description}
      </p>
    </div>
  </div>
);
