"use client";

import { type FC } from "react";
import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Services } from "@/components/sections/services";
import { Projects } from "@/components/sections/projects";
import { Experiences } from "@/components/sections/experiences";
import { Testimonial } from "@/components/sections/testimonial";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { PageLoader } from "@/components/portfolio/page-loader";
import { BackToTop } from "@/components/ui/back-to-top";
import { ToastContainer } from "@/components/ui/toast";
import { BrandBadge } from "@/components/ui/brand-badge";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { MagneticCursor } from "@/components/ui/magnetic-cursor";
import { LanguageProvider } from "@/context/language-context";

export const HomePage: FC = () => (
  <LanguageProvider>
    <MagneticCursor />
    <ScrollProgress />
    <PageLoader />
    <ToastContainer />
    <BrandBadge />
    <BackToTop />
    <div id="site-content" className="relative z-10 w-full overflow-x-clip">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Projects />
      <Experiences />
      <Testimonial />
      <Contact />
      <Footer />
    </div>
  </LanguageProvider>
);
