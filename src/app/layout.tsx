import "@/app/globals.css";

import { setDefaultOptions } from "date-fns";
import { ru } from "date-fns/locale";
import type { Metadata } from "next";
import type { PropsWithChildren } from "react";

import { Toaster } from "@/components/base/sonner";
import { Faq } from "@/components/ui/faq";
import { Footer } from "@/components/ui/footer";
import { Header } from "@/components/ui/header";
import { InfoBlock } from "@/components/ui/info-block";
import { Newsletter } from "@/components/ui/newsletter";
import { manrope } from "@/constants/fonts";

export const metadata: Metadata = {
  title: {
    default: "ZPIFS",
    template: "%s | ZPIFS",
  },
  description: "ZPIFS",
};

setDefaultOptions({ locale: ru });

const RootLayout = ({ children }: PropsWithChildren) => {
  return (
    <html lang="ru" className={manrope.variable}>
      <body className={`${manrope.variable} overflow-x-hidden antialiased`}>
        <Header />

        <main className="mb-10 laptop:mb-40">
          {children}

          <Faq />
          <Newsletter />
          <InfoBlock />
        </main>

        <Footer />

        <Toaster />
      </body>
    </html>
  );
};

export default RootLayout;
