import Image from "next/image";

export default function StudioMark() {
  return (
    <div className="studio-mark">
      <Image
        src="/brand/intavor-symbol-gradient.svg"
        alt=""
        width={720}
        height={370}
        unoptimized
      />
    </div>
  );
}
