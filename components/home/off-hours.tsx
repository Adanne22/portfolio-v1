import { AudioLines } from "lucide-react";
import { Asset } from "@/components/media/portfolio-media";
import { PersonalPhotos } from "./personal-photos";

const spotify = "https://open.spotify.com/user/9s2ec89uzqty1g1w2536skzv7";

const personalPhotos = [
  { asset: "about-sunglasses-selfie-outdoors", alt: "Princess wearing sunglasses outdoors" },
  { asset: "about-golf-course-view", alt: "A sunny view across the golf course" },
  { asset: "about-pink-top-close-up", alt: "Princess in a pink top" },
  { asset: "about-purple-dress-seated-portrait", alt: "Princess wearing a purple dress" },
];

export function OffHours() {
  return (
    <section className="off-hours home-copy" aria-label="Outside of work">
      <p className="font-geist font-light">
        Off-hours you'll catch me diving into all-day gaming, listening to all kinds of house music on my{" "}
        <a className="brand-chip" href={spotify} target="_blank" rel="noreferrer">
          <span className="brand-mark brand-spotify" aria-hidden="true"><AudioLines size={13} /></span>
          Spotify
        </a>
        , testing new baking recipes, going for a swim or practicing my golf swing.
      </p>
      <PersonalPhotos>
        {personalPhotos.map(({ asset, alt }) => (
          <li key={asset}><Asset asset={asset} alt={alt} sizes="(max-width: 640px) 39vw, 255px" /></li>
        ))}
      </PersonalPhotos>
    </section>
  );
}
