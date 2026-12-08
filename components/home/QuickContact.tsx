import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function QuickContact() {
  return (
    <section className="cta-band dark" aria-labelledby="cta-title">
      <div className="site-shell cta-inner">
        <div>
          <h2 id="cta-title">Have a project in mind?</h2>
          <p>Tell us what you want to build and who it needs to serve.</p>
        </div>
        <Button size="lg" variant="secondary" asChild className="project-cta">
          <Link href="/contact">
            Start a project <ArrowUpRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
