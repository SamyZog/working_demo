import {
  FundCharts,
  FundSelection,
  Hero,
  News,
  Steps,
} from "@/components/elements/landing";

const Page = () => {
  return (
    <>
      <Hero />
      <Steps />
      <News />
      <FundCharts />
      <FundSelection />
    </>
  );
};

export default Page;
