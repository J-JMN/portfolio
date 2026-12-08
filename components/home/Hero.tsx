import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import BrandLogo from "@/components/layout/BrandLogo";
import SectionLink from "@/components/layout/SectionLink";
import { Button } from "@/components/ui/button";
import { founderInfo } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="home-hero"
      className="home-hero dark"
      aria-labelledby="home-title"
    >
      <div className="home-hero-art" aria-hidden="true">
        <Image
          src="/images/intavor-hero-ribbon.webp"
          alt=""
          fill
          preload
          fetchPriority="high"
          sizes="(min-width: 1440px) 1000px, (min-width: 768px) 70vw, 100vw"
        />
      </div>
      <div className="site-shell home-hero-inner">
        <div className="home-hero-copy" data-page-enter>
          <div className="hero-brand">
            <BrandLogo />
          </div>
          <p className="hero-location">
            <MapPin size={16} aria-hidden="true" /> Independent web studio in
            Nairobi
          </p>
          <h1 id="home-title" tabIndex={-1}>
            <span>A better web</span> <span>for good work.</span>
          </h1>
          <p className="hero-description">
            Work directly with {founderInfo.name}, INTAVOR’s founder and
            developer, to design and build your website or web application.
          </p>
          <div className="button-row">
            <Button size="lg" asChild className="project-cta">
              <Link href="/contact" prefetch={false}>
                Start a project <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
            <SectionLink href="#selected-work" className="hero-work-link">
              Explore our work <ArrowDown size={16} aria-hidden="true" />
            </SectionLink>
          </div>
        </div>
      </div>
    </section>
  );
}
