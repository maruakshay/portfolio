import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/home/hero";
import { Proof } from "@/components/home/proof";
import { Work } from "@/components/home/work";
import { Experience } from "@/components/home/experience";
import { Spin } from "@/components/home/spin";
import { Services } from "@/components/home/services";
import { Testimonials } from "@/components/home/testimonials";
import { Faq } from "@/components/home/faq";
import { Lab } from "@/components/home/lab";
import { ChecklistCard } from "@/components/home/checklist-card";
import { lab } from "@/lib/home";
import { FinalCta } from "@/components/home/final-cta";
import { BeyondWork } from "@/components/home/beyond-work";

export default function Home() {
  return (
    <div className="grain">
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-20 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-canvas"
      >
        Skip to work
      </a>
      <SiteHeader />
      <main>
        <Hero />
        <Proof />
        <Spin />
        <Work />
        <Testimonials />
        <Experience />
        <Services />
        <Faq />
        {/* Creator and open source come after the buying decision. */}
        <BeyondWork />
        <Lab
          items={lab.filter((l) => l.slug === "mii-ai-security")}
          label="Open source"
          title={
            <>
              Built in <em>the open.</em>
            </>
          }
          aside="I maintain this AI-security playbook in public. You can read it, use it and fork it free of charge."
          extra={<ChecklistCard />}
        />
      </main>
      <FinalCta />
    </div>
  );
}
