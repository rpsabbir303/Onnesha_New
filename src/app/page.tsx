import { AboutAgency } from "@/components/about-agency";
import { CaseStudies } from "@/components/case-studies";
import { Contact } from "@/components/contact";
import { DesignFeed } from "@/components/design-feed";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { ProcessSection } from "@/components/process-section";
import { Projects } from "@/components/projects";
import { Services } from "@/components/services";
import { Testimonials } from "@/components/testimonials";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <CaseStudies />
        <Projects />
        <ProcessSection />
        <AboutAgency />
        <Testimonials />
        <DesignFeed />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
