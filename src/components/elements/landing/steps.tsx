import Link from "next/link";

import { Section } from "@/components/ui/section";
import { paths } from "@/constants/paths";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    num: 1,
    title: "Выберите фонд",
    description: "Изучите финансовую модель\nи прогнозируемую доходность",
    link: "Перейти к фондам",
  },
  {
    num: 2,
    title: "Приобретайте паи",
    description: "Покупайте паи онлайн — удобно, безопасно и без лишних шагов",
    link: "",
  },
  {
    num: 3,
    title: "Получайте до 58% годовых",
    description:
      "Размер дохода зависит от результатов фонда и рыночной ситуации",
    link: "Калькулятор доходности",
  },
] as const;

export const Steps = () => (
  <div className="bg-muted">
    <Section className="tablet:rounded-t-[80px]">
      <h2 className="mb-16 hidden text-center text-[48px] leading-[60px] font-semibold text-foreground tablet:block">
        Пошаговая инвестиционная инструкция
      </h2>

      <div className="hidden tablet:block">
        <div className="relative grid grid-cols-3 gap-6">
          <div className="absolute top-1/2 left-1/2 h-px w-screen flex-1 -translate-x-1/2 bg-linear-to-r from-transparent to-primary" />

          {STEPS.map((step) => {
            return (
              <div className="flex flex-col items-center gap-6" key={step.num}>
                <StepCircle num={step.num} />
              </div>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-3 gap-9">
          {STEPS.map((step) => (
            <StepItem key={step.num} step={step} />
          ))}
        </div>
      </div>

      <div className="mx-auto grid w-full max-w-[350px] grid-cols-1 gap-9 tablet:hidden">
        {STEPS.map((step) => (
          <div key={step.num} className="flex flex-col items-center gap-9">
            <StepCircle num={step.num} className="outline-0" />

            <StepItem
              key={step.num}
              step={step}
              className="-mt-12 border border-muted"
            />
          </div>
        ))}
      </div>

      <div className="flex justify-center">
        <Link
          href={paths.funds.root}
          className="mt-16 flex w-[350px] items-center justify-center rounded-xl border-2 border-primary/55 bg-linear-to-r from-primary/90 to-primary/54 px-8 py-4 text-xl font-semibold text-primary-foreground backdrop-blur-sm transition-opacity hover:opacity-90"
        >
          Открыть каталог фондов
        </Link>
      </div>
    </Section>
  </div>
);

const StepCircle = ({
  num,
  className,
}: {
  num: number;
  className?: string;
}) => (
  <div
    className={cn(
      "flex size-12 shrink-0 items-center justify-center rounded-[20px] outline-20 outline-background backdrop-blur-sm",
      className,
    )}
    style={{
      background:
        "radial-gradient(circle at 56% 50%, rgba(243,92,38,1) 0%, rgba(243,92,38,0.3) 70%, rgba(247,91,35,0) 100%), linear-gradient(90deg, #feeae3, #feeae3)",
    }}
  >
    <span className="text-xl font-semibold text-primary-foreground">{num}</span>
  </div>
);

const StepItem = ({
  step,
  className,
}: {
  step: (typeof STEPS)[number];
  className?: string;
}) => (
  <div
    className={cn(
      "mx-auto flex min-h-[220px] w-full flex-col justify-between overflow-hidden rounded-3xl bg-card p-6 shadow-[0px_36px_92px_0px_rgba(192,183,179,0.2)]",
      className,
    )}
  >
    <div className="flex flex-col gap-2">
      <p className="text-2xl font-semibold text-foreground">{step.title}</p>
      <p className="text-base leading-[22px] font-medium whitespace-pre-wrap text-muted-foreground opacity-90">
        {step.description}
      </p>
    </div>

    {step.link && (
      <Link
        href={paths.funds.root}
        className="text-base leading-[22px] font-medium text-primary"
      >
        {step.link}
      </Link>
    )}
  </div>
);
