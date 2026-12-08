import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1} className="not-found">
      <div className="site-shell" data-page-enter>
        <h1>Page not found</h1>
        <p>
          This page may have moved. You can return to the homepage or browse our
          client work.
        </p>
        <div className="button-row">
          <Button asChild>
            <Link href="/">
              <ArrowLeft aria-hidden="true" /> Home
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/projects">View client work</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
