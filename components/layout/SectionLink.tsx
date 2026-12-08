"use client";

import Link from "next/link";
import type { ComponentProps } from "react";

type SectionLinkProps = Omit<
  ComponentProps<typeof Link>,
  "href" | "onNavigate"
> & {
  href: `#${string}`;
};

export default function SectionLink({ href, ...props }: SectionLinkProps) {
  return (
    <Link
      prefetch={false}
      {...props}
      href={href}
      onNavigate={() => {
        document.getElementById(href.slice(1))?.focus({ preventScroll: true });
      }}
    />
  );
}
