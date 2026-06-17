import logoAsset from "../../assets/nova-plus-logo.png.asset.json";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="#top" className={`group inline-flex items-center ${className}`} aria-label="NOVA PLUS home">
      <img
        src={logoAsset.url}
        alt="NOVA PLUS"
        className="h-32 w-auto md:h-28 lg:h-32"
        width={1024}
        height={512}
        loading="eager"
      />
    </a>
  );
}
