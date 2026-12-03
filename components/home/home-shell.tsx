import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Asset } from "@/components/media/portfolio-media";
import { ReachOut } from "./reach-out";

export function HomeHeader() {
  return (
    <header className="home-header home-narrow">
      <div className="home-identity">
        <span className="identity-avatar">
          <Asset
            asset="princess-cummings-profile-portrait-small"
            sizes="36px"
          />
        </span>
        <h1>Princess Karen Cummings</h1>
      </div>
      <ThemeToggle />
    </header>
  );
}

export function HomeFooter({ contact }: { contact: string }) {
  return (
    <footer className="home-footer" id="contact">
      <h2 className="font-display">
        The best projects starts with a conversation.
      </h2>
      <ReachOut href={contact} />
    </footer>
  );
}
