import AboutBuildArt from "@/components/illustrations/AboutBuildArt";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageBanner from "@/components/layout/PageBanner";
import QuickContact from "@/components/home/QuickContact";
import { Button } from "@/components/ui/button";
import { founderInfo } from "@/lib/data";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Nairobi Website Development Studio",
  description:
    "Meet INTAVOR, the founder-led Nairobi studio designing and developing purposeful websites and custom web applications for organisations.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <PageBanner
        title="An independent web studio in Nairobi."
        description="INTAVOR designs and builds websites and web applications for organisations in Kenya and internationally."
        backdrop={<AboutBuildArt />}
      />

      <section className="site-section" aria-labelledby="about-founder">
        <div className="site-shell about-layout">
          <div className="about-panel" data-reveal>
            <h2 id="about-founder">Work directly with the founder</h2>
            <p>
              {founderInfo.name} is INTAVOR’s founder and developer. You work
              with Joseph from the first conversation through design,
              development and launch.
            </p>
            <Button variant="outline" asChild>
              <Link href="/projects">
                See the work <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <div className="about-panel" data-reveal>
            <h2>Where the name comes from</h2>
            <p>
              INTAVOR combines intent and endeavour. Every project starts with a
              practical question. What should people be able to understand or do
              when they arrive? The answer shapes the site’s content, design and
              functionality.
            </p>
          </div>
        </div>
      </section>

      <QuickContact />
    </main>
  );
}
