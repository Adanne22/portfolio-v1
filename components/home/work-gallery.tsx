import { Asset } from "@/components/media/portfolio-media";
import { ProjectGallery } from "./project-gallery";

export function WorkGallery() {
  return (
    <section id="more-work" className="more-work" aria-label="More work">
      <ProjectGallery>
        <figure className="gallery-card gallery-smart-home">
          <div className="gallery-phones">
            {[
              "smart-home-welcome-screen",
              "smart-home-assistant-overview",
              "smart-home-lighting-controls",
            ].map((asset) => (
              <div key={asset}>
                <Asset
                  asset="mockup-iphone-14-pro-deep-purple-frame"
                  sizes="130px"
                />
                <span>
                  <Asset asset={asset} sizes="120px" />
                </span>
              </div>
            ))}
          </div>
          <figcaption className="sr-only">Smart home app</figcaption>
        </figure>
        <figure className="gallery-card gallery-sonar">
          <div className="sonar-tablet">
            <Asset
              asset="mockup-galaxy-tab-s8-ultra-frame"
              sizes="(max-width: 640px) 85vw, 590px"
            />
            <div className="sonar-screen">
              <Asset
                asset="sonar-solana-home-screen"
                sizes="(max-width: 640px) 80vw, 550px"
              />
            </div>
          </div>
          <div className="sonar-pen">
            <Asset asset="mockup-galaxy-s-pen" sizes="300px" />
          </div>
          <figcaption className="sr-only">Sonar home screen</figcaption>
        </figure>
        <figure className="gallery-card gallery-swapbox">
          <Asset
            asset="swapbox-mobile-app-collage"
            alt="SwapBox mobile app screens"
            sizes="(max-width: 640px) 82vw, 608px"
          />
        </figure>
        <figure className="gallery-card gallery-sonar-dex">
          <div className="dex-tablet">
            <Asset
              asset="mockup-ipad-angled-frame"
              sizes="(max-width: 640px) 85vw, 608px"
            />
            <div className="dex-screen">
              <Asset
                asset="sonar-serum-dex-manager"
                sizes="(max-width: 640px) 80vw, 570px"
              />
            </div>
          </div>
          <figcaption className="sr-only">Sonar Serum DEX manager</figcaption>
        </figure>
        <figure className="gallery-card gallery-analytics">
          <div className="analytics-tablet">
            <Asset
              asset="mockup-ipad-mini-frame"
              sizes="(max-width: 640px) 75vw, 540px"
            />
            <div className="analytics-screen">
              <Asset
                asset="sales-analytics-dashboard"
                sizes="(max-width: 640px) 70vw, 500px"
              />
            </div>
          </div>
          <figcaption className="sr-only">Sales analytics dashboard</figcaption>
        </figure>
      </ProjectGallery>
    </section>
  );
}
