import type { ComponentType } from "react";
import ScoutingHubMockup from "./ScoutingHub";
import AgencyFinanceMockup from "./AgencyFinance";
import RecruitmentCrmMockup from "./RecruitmentCrm";
import FoundersWayMockup from "./FoundersWay";
import SandalwoodSageMockup from "./SandalwoodSage";

// Interactive previews, keyed by project id in ../data.ts.
export const MOCKUPS: Record<string, ComponentType> = {
  "scouting-hub": ScoutingHubMockup,
  "agency-finance": AgencyFinanceMockup,
  "recruitment-crm": RecruitmentCrmMockup,
  "founders-way": FoundersWayMockup,
  "sandalwood-sage": SandalwoodSageMockup,
};

export type Still = { src: string; alt: string; width: number; height: number };

// Projects shown as a picture of the real product instead of an interactive
// preview. Exported from the Sprint Labs Home Page Figma file, made-up data only.
export const STILLS: Record<string, Still> = {
  "mentor-hub": {
    src: "/work/mentor-hub-dashboard.webp",
    alt: "Mentor Hub dashboard showing duty of care, rep agreements and quick logging for a team of mentors",
    width: 1920,
    height: 1200,
  },
  "gk-icon": {
    src: "/work/gk-icon-home.webp",
    alt: "GK Icon app home screen with the video of the day, a goalkeeper making a diving save",
    width: 780,
    height: 1691,
  },
};
