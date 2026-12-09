import type { ReactNode } from "react";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

import { BackToTop } from "@/components/ui/back-to-top";

interface MarketingLayoutProps {
  children: ReactNode;
}

export default function MarketingLayout({ children }: MarketingLayoutProps) {
  return (
    <>
      <Navbar />

      <main className="flex-1">{children}</main>

      <Footer />

      <BackToTop />
    </>
  );
}
