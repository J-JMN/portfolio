"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import BrandLogo from "./BrandLogo";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/data";

const navigation = [
  { label: "How we work", href: "/experience" },
  { label: "About", href: "/about" },
];

const mobileQuery = "(max-width: 760px)";
const hoverQuery = "(min-width: 761px) and (hover: hover)";

function subscribeToViewport(update: () => void) {
  const viewport = window.matchMedia(mobileQuery);
  viewport.addEventListener("change", update);
  return () => viewport.removeEventListener("change", update);
}

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isMobile = useSyncExternalStore(
    subscribeToViewport,
    () => window.matchMedia(mobileQuery).matches,
    () => false,
  );
  const [pastHero, setPastHero] = useState(false);
  const headerVisible = !isHome || pastHero;
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesMenu, setServicesMenu] = useState<"closed" | "hover" | "open">(
    "closed",
  );
  const servicesOpen = servicesMenu !== "closed";
  const navPrefetch = headerVisible && (!isMobile || menuOpen) ? undefined : false;
  const header = useRef<HTMLElement>(null);
  const disclosure = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const servicesButton = useRef<HTMLButtonElement>(null);
  const servicesCloseTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(servicesCloseTimer.current), []);

  function closeNavigation() {
    setServicesMenu("closed");
    setMenuOpen(false);
  }

  useEffect(() => {
    if (!isHome) return;
    const hero = document.getElementById("home-hero");
    if (!hero) return;

    const scrollOffset = parseFloat(
      getComputedStyle(document.documentElement).scrollPaddingTop,
    );
    const revealAt = Math.ceil(scrollOffset || 0) + 2;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const passed = entry.boundingClientRect.bottom <= revealAt + 1;
        if (!passed) {
          if (header.current?.contains(document.activeElement)) {
            document
              .getElementById("home-title")
              ?.focus({ preventScroll: true });
          }
          setMenuOpen(false);
          setServicesMenu("closed");
        }
        setPastHero(passed);
      },
      { rootMargin: `-${revealAt}px 0px 0px 0px` },
    );

    observer.observe(hero);
    return () => {
      observer.disconnect();
      setPastHero(false);
    };
  }, [isHome]);

  function scrollHome() {
    if (isHome && !window.location.hash) window.scrollTo({ top: 0 });
  }

  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !header.current?.contains(event.target)
      ) {
        setServicesMenu("closed");
        setMenuOpen(false);
      }
    }

    function onEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;

      if (servicesOpen) {
        setServicesMenu("closed");
        if (disclosure.current?.contains(document.activeElement)) {
          servicesButton.current?.focus({ preventScroll: true });
        }
      } else if (menuOpen) {
        setMenuOpen(false);
        if (header.current?.contains(document.activeElement)) {
          menuButton.current?.focus({ preventScroll: true });
        }
      }
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onEscape);
    };
  }, [menuOpen, servicesOpen]);

  return (
    <header
      ref={header}
      className="site-header dark"
      data-home={isHome}
      data-visible={headerVisible}
      inert={!headerVisible}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          closeNavigation();
      }}
    >
      <div className="header-glass">
        <div className="site-shell header-inner">
          <Link
            href="/"
            prefetch={isHome ? false : undefined}
            aria-label="INTAVOR home"
            className="brand-link"
            onClick={closeNavigation}
            onNavigate={scrollHome}
          >
            <BrandLogo />
          </Link>

          <Button
            asChild
            size="lg"
            variant="secondary"
            className="header-cta header-cta-mobile project-cta"
          >
            <Link
              href="/contact"
              prefetch={headerVisible ? undefined : false}
              aria-current={pathname === "/contact" ? "page" : undefined}
              onClick={closeNavigation}
            >
              Start a project <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>

          <button
            type="button"
            ref={menuButton}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="site-navigation"
            className="menu-toggle"
            onClick={() => {
              if (menuOpen) setServicesMenu("closed");
              setMenuOpen(!menuOpen);
            }}
          >
            <span className="menu-icon" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>

          <nav
            id="site-navigation"
            aria-label="Main navigation"
            className="site-nav"
            data-open={menuOpen}
            inert={isMobile && !menuOpen}
          >
            <Link
              className="nav-link"
              aria-current={pathname === "/" ? "page" : undefined}
              data-active={pathname === "/"}
              href="/"
              prefetch={isHome ? false : navPrefetch}
              onClick={closeNavigation}
              onNavigate={scrollHome}
            >
              Home
            </Link>
            <Link
              className="nav-link"
              aria-current={pathname === "/projects" ? "page" : undefined}
              data-active={pathname.startsWith("/projects")}
              href="/projects"
              prefetch={navPrefetch}
              onClick={closeNavigation}
            >
              Work
            </Link>
            <div
              ref={disclosure}
              className="nav-disclosure"
              onPointerEnter={(event) => {
                if (
                  event.pointerType === "mouse" &&
                  window.matchMedia(hoverQuery).matches
                ) {
                  clearTimeout(servicesCloseTimer.current);
                  setServicesMenu((state) =>
                    state === "closed" ? "hover" : state,
                  );
                }
              }}
              onPointerLeave={(event) => {
                if (
                  event.pointerType === "mouse" &&
                  window.matchMedia(hoverQuery).matches &&
                  !event.currentTarget.querySelector(":focus-visible")
                ) {
                  clearTimeout(servicesCloseTimer.current);
                  servicesCloseTimer.current = setTimeout(() => {
                    if (!disclosure.current?.querySelector(":focus-visible")) {
                      setServicesMenu((state) =>
                        state === "hover" ? "closed" : state,
                      );
                    }
                  }, 140);
                }
              }}
              onBlur={(event) => {
                if (
                  !event.currentTarget.contains(event.relatedTarget) &&
                  !event.currentTarget.matches(":hover")
                ) {
                  setServicesMenu("closed");
                }
              }}
            >
              <button
                ref={servicesButton}
                type="button"
                aria-controls="service-navigation"
                aria-expanded={servicesOpen}
                className="nav-link"
                data-active={pathname.startsWith("/services")}
                onClick={(event) => {
                  setServicesMenu((state) => {
                    if (state === "hover" && event.detail > 0) return "open";
                    return state === "closed" ? "open" : "closed";
                  });
                }}
              >
                Services <ChevronDown size={15} aria-hidden="true" />
              </button>
              <div
                id="service-navigation"
                className="service-navigation"
                data-open={servicesOpen}
                inert={!servicesOpen}
              >
                <div className="service-navigation-links">
                  {services.map((service) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      prefetch={servicesOpen ? navPrefetch : false}
                      aria-current={
                        pathname === service.href ? "page" : undefined
                      }
                      onClick={closeNavigation}
                    >
                      <service.icon size={19} aria-hidden="true" />
                      {service.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {navigation.map((item) => (
              <Link
                key={item.href}
                className="nav-link"
                aria-current={pathname === item.href ? "page" : undefined}
                data-active={pathname === item.href}
                href={item.href}
                prefetch={navPrefetch}
                onClick={closeNavigation}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Button
            asChild
            size="lg"
            variant="secondary"
            className="header-cta header-cta-desktop project-cta"
          >
            <Link
              href="/contact"
              prefetch={headerVisible ? undefined : false}
              aria-current={pathname === "/contact" ? "page" : undefined}
              onClick={closeNavigation}
            >
              Start a project <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
