import { Link } from "@tanstack/react-router";
import logoSrc from "../../assets/nova-plus-logo.png";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      to="/"
      hash="top"
      className={`group inline-flex items-center ${className}`}
      aria-label="NOVA PLUS home"
    >
      <img
        src={logoSrc}
        alt="NOVA PLUS"
        className="h-32 w-auto md:h-28 lg:h-32"
        width={1024}
        height={512}
        loading="eager"
      />
    </Link>
  );
}
