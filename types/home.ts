import type { ReactNode } from "react";

type WorkTileLabel = {
  label: string;
  kind?: "visual";
  surface?: "sonar" | "sonar-dex" | "swapbox" | "serv" | "kippa" | "axia";
};

export type ProjectCardProps = {
  company?: string;
  title: string;
  dates?: string;
  href?: string;
  tile?: WorkTileLabel;
  children: ReactNode;
};

export type ExpandedWorkTile = Omit<ProjectCardProps, "children"> & {
  key: string;
  preview: (delay: number) => ReactNode;
};

export type ProjectScreen = { asset: string; alt: string };
