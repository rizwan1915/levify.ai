import Image from "next/image";
import Link from "next/link";

/** Official Levify wordmark (cut from the brand logo, transparent PNG). */
export function LogoMark({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <Image
      src={light ? "/levify-wordmark-light.png" : "/levify-wordmark.png"}
      alt="Levify"
      width={587}
      height={200}
      priority={!light}
      className={className}
    />
  );
}

export function Logo() {
  return (
    <Link href="/" aria-label="Levify home" className="logo block transition-transform duration-300 hover:-translate-y-0.5">
      <LogoMark className="h-7 w-auto" />
    </Link>
  );
}
