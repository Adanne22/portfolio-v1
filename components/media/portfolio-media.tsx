import Image from "next/image";
import GrainImage from "./grain-image";

export function Asset({
  asset,
  alt = "",
  sizes,
  grainDelay,
}: {
  asset: string;
  alt?: string;
  sizes: string;
  grainDelay?: number;
}) {
  const src = `/images/figma/${asset}.webp`;
  return grainDelay === undefined ? (
    <Image src={src} alt={alt} fill sizes={sizes} />
  ) : (
    <GrainImage src={src} alt={alt} sizes={sizes} delay={grainDelay} />
  );
}

export function PhoneMockup({
  asset,
  alt,
  sizes,
  grainDelay,
  frame = "mockup-iphone-16-pro-front-frame",
  className = "",
}: {
  asset: string;
  alt: string;
  sizes: string;
  grainDelay?: number;
  frame?: string;
  className?: string;
}) {
  return (
    <div
      className={`phone ${className}`.trim()}
      data-grain-mockup={grainDelay !== undefined || undefined}
    >
      <Asset asset={frame} sizes={sizes} />
      <div className="phone-screen">
        <Asset asset={asset} alt={alt} sizes={sizes} grainDelay={grainDelay} />
      </div>
    </div>
  );
}
