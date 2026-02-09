import { FundsList } from "@/components/elements/funds";
import { FUNDS_LIST } from "@/components/elements/funds/funds-list";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Section } from "@/components/ui/section";

export default function FundsPage() {
  return (
    <div className="bg-muted">
      <Section className="bg-transparent bg-[url('/images/bg-funds-2.png')] bg-cover bg-center bg-no-repeat pt-6 pb-0">
        <Breadcrumbs itemClassName="text-background" />

        <h1 className="relative aspect-video h-[448px] pt-8 text-[28px] leading-[36px] font-bold text-background phone:text-[36px] phone:leading-[44px] laptop:text-[48px] laptop:leading-[56px]">
          Фонды для инвестиций
        </h1>
      </Section>

      <Section className="rounded-t-[80px] bg-card">
        <FundsList funds={FUNDS_LIST} />
      </Section>
    </div>
  );
}
