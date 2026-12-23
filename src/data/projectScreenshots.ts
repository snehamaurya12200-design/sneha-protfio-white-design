import previewReceipts from "@/assets/preview-receipts.jpg";
import previewFirstWeek from "@/assets/preview-firstweek.jpg";
import previewMoodMoney from "@/assets/preview-moodmoney.jpg";

export interface ProjectScreenshotAsset {
  /** Genuine desktop screenshot from src/assets or public/assets (never fabricated). */
  desktop?: string;
  /** Exact natural aspect ratio class to prevent cropping important UI elements. */
  desktopAspectClass: string;
  /** Set true when the genuine screenshot is mobile/portrait so it renders inside a balanced framed stage. */
  isPortraitStage?: boolean;
  /** Optional genuine mobile screenshot imported from src/assets. */
  mobile?: string;
  /** Expected asset filename for projects awaiting a genuine screenshot. */
  expectedAssetHint: string;
}

/**
 * Single source of truth for genuine project screenshots.
 * To add a missing screenshot later, place the real image inside `src/assets/`,
 * import it above, and assign it to `desktop` (and optionally `mobile`).
 */
export const PROJECT_SCREENSHOTS: Record<string, ProjectScreenshotAsset> = {
  "pathfinder-ai": {
    desktopAspectClass: "aspect-[16/10]",
    expectedAssetHint: "src/assets/preview-pathfinder.jpg",
  },
  "ai-college-query-chatbot": {
    desktop: "/assets/aistudio/image_d2b00c21.png",
    desktopAspectClass: "aspect-[1902/912]",
    expectedAssetHint: "public/assets/aistudio/image_d2b00c21.png",
  },
  "evalora-ai": {
    desktop: "/assets/aistudio/image_682f8f76.png",
    desktopAspectClass: "aspect-[1881/911]",
    expectedAssetHint: "public/assets/aistudio/image_682f8f76.png",
  },
  "memoir-ai": {
    desktop: "/assets/aistudio/image_6e7242c9.png",
    desktopAspectClass: "aspect-[1881/897]",
    expectedAssetHint: "public/assets/aistudio/image_6e7242c9.png",
  },
  accessgap: {
    desktop: "/assets/aistudio/image_4651e7c8.png",
    desktopAspectClass: "aspect-[1880/907]",
    expectedAssetHint: "public/assets/aistudio/image_4651e7c8.png",
  },
  "udyog-mitra": {
    desktop: "/assets/aistudio/image_5c73169d.png",
    desktopAspectClass: "aspect-[540/867]",
    isPortraitStage: true,
    expectedAssetHint: "public/assets/aistudio/image_5c73169d.png",
  },
  "mood-money": {
    desktop: previewMoodMoney,
    desktopAspectClass: "aspect-[16/10]",
    expectedAssetHint: "src/assets/preview-moodmoney.jpg",
  },
  "your-life-in-rec": {
    desktop: previewReceipts,
    desktopAspectClass: "aspect-[16/10]",
    expectedAssetHint: "src/assets/preview-receipts.jpg",
  },
  "first-week": {
    desktop: previewFirstWeek,
    desktopAspectClass: "aspect-[16/10]",
    expectedAssetHint: "src/assets/preview-firstweek.jpg",
  },
  stumate: {
    desktopAspectClass: "aspect-[16/10]",
    expectedAssetHint: "src/assets/preview-stumate.jpg",
  },
};
