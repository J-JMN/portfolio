import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import FadeIn from "@/components/animations/FadeIn";
import { brandInfo, founderInfo } from "@/lib/data";
import HeroBackdrop from "@/components/illustrations/HeroBackdrop";

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-svh items-center overflow-hidden pb-10 pt-20">
      <div className="absolute inset-0 -z-10">
        <HeroBackdrop />
      </div>
      <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-linear-to-t from-background to-transparent" />

      <div className="container mx-auto grid min-w-0 grid-cols-1 items-center gap-10 px-4 md:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        {/* Text Content */}
        <div className="order-2 min-w-0 space-y-6 text-center lg:order-1 lg:text-left [@media(max-height:760px)]:space-y-4">
          <FadeIn delay={0.1}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/50 border border-border/50 text-primary text-sm font-medium mb-2 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Websites &amp; web applications
            </div>
          </FadeIn>

          <div className="space-y-4">
            <FadeIn delay={0.2} className="reveal-critical">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold tracking-tight leading-[1.08] [@media(max-height:760px)]:lg:text-5xl">
                Website and web application development{" "}
                <span className="text-transparent bg-clip-text bg-linear-to-r from-white via-[#c4bcff] to-primary">
                  built around real goals.
                </span>
              </h1>
            </FadeIn>
            <FadeIn delay={0.3}>
              <h2 className="text-lg font-semibold leading-snug text-foreground/90 md:text-xl">
                Led by{" "}
                <Link
                  href="/about"
                  className="underline decoration-primary/60 underline-offset-4 transition-colors hover:text-primary"
                >
                  {founderInfo.name}
                </Link>{" "}
                in Nairobi, working with organisations in Kenya and
                internationally.
              </h2>
            </FadeIn>
          </div>

          <FadeIn delay={0.4}>
            <p className="text-base text-muted-foreground max-w-lg mx-auto lg:mx-0 leading-relaxed md:text-lg">
              {brandInfo.bio}
            </p>
          </FadeIn>

          <FadeIn
            delay={0.5}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2"
          >
            <Button
              size="lg"
              className="rounded-full px-8 h-12 text-base shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all"
              asChild
            >
              <Link href="/projects">
                View Our Work
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="start-project-cta rounded-full px-8 h-12 text-base hover:bg-secondary/50"
              asChild
            >
              <Link href="/contact">Start a Project</Link>
            </Button>
          </FadeIn>
        </div>

        {/* Visual Content */}
        <div className="relative order-1 flex min-w-0 justify-center overflow-hidden py-4 lg:order-2">
          <FadeIn delay={0.3} direction="left">
            <div className="relative flex h-60 w-60 items-center justify-center overflow-visible md:h-80 md:w-80 [@media(max-height:760px)]:md:h-64 [@media(max-height:760px)]:md:w-64">
              {/* Decorative particles remain static on small screens. */}
              {[...Array(6)].map((_, i) => (
                <span
                  key={i}
                  aria-hidden="true"
                  className={`hero-particle absolute h-2 w-2 rounded-full bg-primary/60 ${
                    i > 2 ? "hidden md:block" : ""
                  }`}
                  style={{
                    top: `${20 + i * 15}%`,
                    left: i % 2 === 0 ? "5%" : "90%",
                    animationDuration: `${3 + i * 0.5}s`,
                    animationDelay: `${i * 0.3}s`,
                  }}
                />
              ))}

              <div className="hero-glow absolute -inset-8 rounded-full bg-linear-to-tr from-primary/25 via-[#a99cff]/15 to-[#1e2b3b]/30 opacity-40 blur-3xl" />

              {/* Secondary Glow Ring */}
              <div
                className="hero-orbit-slow absolute -inset-4 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, transparent 60%, rgb(122 108 255 / 0.15) 100%)",
                }}
              />

              {/* Primary Animated Gradient Ring */}
              <div
                className="hero-orbit absolute inset-0 rounded-full p-1"
                style={{
                  background:
                    "conic-gradient(from 0deg, transparent 0%, #7a6cff 20%, #a99cff 40%, transparent 60%)",
                }}
              >
                <div className="w-full h-full rounded-full bg-background" />
              </div>

              {/* Inner Highlight Ring */}
              <div className="hero-pulse-ring absolute inset-1 rounded-full border border-primary/30" />

              {/* Brand mark */}
              <div className="absolute inset-3 rounded-full overflow-hidden shadow-2xl border-2 border-white/10 bg-background flex items-center justify-center">
                <div className="hero-brand-enter flex w-full flex-col items-center gap-4 px-8 text-center">
                  <div className="hero-brand-float w-full max-w-56">
                    <Image
                      src="/brand/intavor-symbol-gradient.svg"
                      alt="INTAVOR"
                      width={720}
                      height={370}
                      priority
                      className="h-auto w-full"
                    />
                  </div>
                  <span className="text-sm font-semibold tracking-[0.3em] text-foreground">
                    INTAVOR
                  </span>
                </div>
              </div>

              {/* Decorative Corner Accents */}
              <div className="hero-corner-pulse absolute -right-2 -top-2 h-4 w-4 rounded-tr-lg border-r-2 border-t-2 border-primary" />
              <div className="hero-corner-pulse absolute -bottom-2 -left-2 h-4 w-4 rounded-bl-lg border-b-2 border-l-2 border-primary [animation-delay:1s]" />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
