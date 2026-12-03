import { CareerSection } from "@/components/home/career-section";
import ExpandedWork from "@/components/home/expanded-work";
import { HomeIntro } from "@/components/home/home-intro";
import { HomeFooter, HomeHeader } from "@/components/home/home-shell";
import { OffHours } from "@/components/home/off-hours";
import { SelectedWork } from "@/components/home/selected-work";
import { WorkGallery } from "@/components/home/work-gallery";
import WorkSection from "@/components/home/work-section";
import "./home.css";

const contact = "mailto:princesskarencummings@gmail.com";
const resume =
  "https://drive.google.com/file/d/1xsAmx2fE68aMkMf0Y1bDPzGBs1sgTmmM/view";

export default function Home() {
  return (
    <div className="portfolio-home">
      <HomeHeader />
      <main>
        <HomeIntro contact={contact} resume={resume} />
        <WorkSection all={<ExpandedWork />} selected={<SelectedWork />} />
        <CareerSection />
        <WorkGallery />
        <OffHours />
      </main>
      <HomeFooter contact={contact} />
    </div>
  );
}
