import Image from "next/image";
import theme from "../../../content/theme.json" with { type: "json" };
import { practitioner } from "@/lib/siteData";
import { PsiBadge } from "@/components/ui/Ornaments";

interface LogoSettings {
  image: string | null;
  lightImage?: string | null;
  height: number;
  alt: string;
}

const logo = theme.logo as LogoSettings;

/** Intrinsic size of the Activator Coaching Academy logo files. */
const RATIO = 236 / 199;

/**
 * The Activator Coaching Academy logo from content/theme.json. `onDark` picks
 * the white-lettered version for the footer. Falls back to the psi mark when no
 * logo image is set.
 */
export default function BrandLogo({ onDark = false, fallbackClassName = "h-9 w-9" }: { onDark?: boolean; fallbackClassName?: string }) {
  const src = (onDark && logo.lightImage) || logo.image;
  if (!src) return <PsiBadge className={fallbackClassName} />;
  const height = logo.height;
  return (
    <Image
      src={src}
      alt={logo.alt || practitioner.logoName}
      width={Math.round(height * RATIO)}
      height={height}
      priority={!onDark}
      className="w-auto shrink-0"
      style={{ height }}
    />
  );
}
