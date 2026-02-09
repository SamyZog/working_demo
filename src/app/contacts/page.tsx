import { Map } from "@/components/elements/contacts";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Section } from "@/components/ui/section";

const ContactsPage = () => {
  return (
    <>
      <Section className="pt-6 pb-0">
        <Breadcrumbs />
      </Section>

      <Section className="pt-8 pb-0">
        <h1 className="text-[28px] leading-[36px] font-bold text-foreground phone:text-[36px] phone:leading-[44px] laptop:text-[48px] laptop:leading-[56px]">
          Контакты
        </h1>
      </Section>

      <Map />
    </>
  );
};

export default ContactsPage;
