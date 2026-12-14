import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as loadPlusJakarta } from "@remotion/google-fonts/PlusJakartaSans";

const playfair = loadPlayfair("italic", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});

const plusJakarta = loadPlusJakarta("italic", {
  weights: ["300", "400", "500", "600"],
  subsets: ["latin"],
});

export const SERIF_FONT = `${playfair.fontFamily}, "Playfair Display", Georgia, serif`;
export const SANS_FONT = `${plusJakarta.fontFamily}, "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif`;
