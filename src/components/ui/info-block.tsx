import { IconChevronDown } from "@tabler/icons-react";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/base/collapsible";
import { Section } from "@/components/ui/section";

export const InfoBlock = () => (
  <Section className="px-0 tablet:px-4">
    <div className="rounded-3xl bg-muted p-8">
      <div className="space-y-4 text-sm leading-5 font-medium text-muted-foreground">
        <p>
          В соответствии с Федеральным законом от 29.11.2001 №156-ФЗ &quot;Об
          инвестиционных фондах&quot; паи ЗПИФН подразумевают долевое владение в
          объектах коммерческой недвижимости. Другими словами, покупка паев
          фондов недвижимости аналогично приобретению доли в объекте.
        </p>
        <p>
          Пай — это именная ценная бумага, которая подтверждает право на
          пропорциональную долю от имущества и доходов фонда: чем большим
          количеством паев (долей) владеет инвестор, тем выше будет его доход. В
          соответствии с Федеральным законом от 29.11.2001 №156-ФЗ &quot;Об
          инвестиционных фондах&quot; паи ЗПИФН подразумевают долевое владение в
          объектах коммерческой недвижимости. Другими словами, покупка паев
          фондов недвижимости аналогично приобретению доли в объекте.
        </p>
      </div>

      <Collapsible className="mt-4">
        <CollapsibleTrigger className="flex items-center gap-2 text-sm font-medium text-primary data-panel-open:[&_svg]:rotate-180">
          Показать полностью{" "}
          <IconChevronDown className="size-4 text-primary duration-150" />
        </CollapsibleTrigger>
        <CollapsibleContent>
          <p className="py-2 text-muted-foreground">Подробнее о ЗПИФ</p>
        </CollapsibleContent>
      </Collapsible>
    </div>
  </Section>
);
