import Image from "next/image";

type ObraimsLogoProps = {
  className?: string;
  variant?: "full" | "mark";
  dark?: boolean;
};

export function ObraimsLogo({ className = "", variant = "full", dark = false }: ObraimsLogoProps) {
  // The logo has a dark background — mix-blend-screen makes black transparent
  // so it sits cleanly on any background (dark header or light page)
  const blendClass = "mix-blend-screen";

  if (variant === "mark") {
    return (
      <span
        className={`relative inline-block overflow-hidden ${className}`}
        style={{ width: 40, height: 40 }}
      >
        <Image
          src="/icons/obraims-icon-192.png"
          alt="Obraims"
          fill
          className={`object-contain ${blendClass}`}
          sizes="40px"
        />
      </span>
    );
  }

  return (
    <span
      className={`relative inline-block overflow-hidden ${dark ? "" : ""} ${className}`}
      style={{ width: 148, height: 52 }}
    >
      <Image
        src="/brand/obraims-logo-full.png"
        alt="Obraims Lending Platform"
        fill
        className={`object-contain object-left ${blendClass}`}
        sizes="148px"
        priority
      />
    </span>
  );
}
