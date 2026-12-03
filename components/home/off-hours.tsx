import { AudioLines } from "lucide-react";
import { Asset } from "@/components/media/portfolio-media";
import { BrandChip } from "./brand-chip";
import { PersonalPhotos } from "./personal-photos";
import { WordFillCopy } from "./word-fill-copy";

const spotify = "https://open.spotify.com/user/9s2ec89uzqty1g1w2536skzv7";

const personalPhotos = [
  {
    asset: "about-sunglasses-selfie-outdoors",
    alt: "Princess wearing sunglasses outdoors",
  },
  {
    asset: "about-golf-course-view",
    alt: "A sunny view across the golf course",
  },
  { asset: "about-pink-top-close-up", alt: "Princess in a pink top" },
  {
    asset: "about-purple-dress-seated-portrait",
    alt: "Princess wearing a purple dress",
  },
];

export function OffHours() {
  return (
    <section className="off-hours home-copy" aria-label="Outside of work">
      <WordFillCopy>
        <p className="font-geist font-light">
          Off-hours you&apos;ll catch me diving into all-day gaming, listening
          to all kinds of house music on my{" "}
          <BrandChip
            kind="spotify"
            mark={<AudioLines size={13} />}
            href={spotify}
          >
            Spotify
          </BrandChip>
          , testing new baking recipes, going for a swim or practicing my golf
          swing.
        </p>
      </WordFillCopy>
      <PersonalPhotos>
        {personalPhotos.map(({ asset, alt }) => (
          <li key={asset}>
            <Asset
              asset={asset}
              alt={alt}
              sizes="(max-width: 640px) 39vw, 255px"
            />
          </li>
        ))}
      </PersonalPhotos>
    </section>
  );
}
