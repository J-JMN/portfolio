import Image from "next/image";

export default function BrandLogo() {
  return (
    <Image
      src="/brand/intavor-wordmark.webp"
      width={338}
      height={76}
      alt="INTAVOR"
      className="brand-logo"
      unoptimized
    />
  );
}
