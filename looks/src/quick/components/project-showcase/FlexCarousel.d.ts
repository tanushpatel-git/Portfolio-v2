import type { CSSProperties, ReactElement } from "react";

export interface FlexCarouselItem {
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
}

export interface FlexCarouselProps {
  items: FlexCarouselItem[];
  preset?: "liquid" | "ribbon" | "vortex" | "arch";
  intro?: "rise" | "bloom" | "spin" | "deal" | "fade" | "none";
  cardHeight?: number;
  gap?: number;
  squeeze?: number;
  focusOnClick?: boolean;
  captions?: boolean;
  fit?: "natural" | "portrait" | "square" | "landscape";
  radius?: number;
  lensWidth?: number;
  lensHeight?: number;
  tilt?: number;
  roundness?: number;
  bend?: number;
  reach?: number;
  curl?: "twist" | "rise" | "fall";
  dispersion?: number;
  liquid?: number;
  followCursor?: boolean;
  autoplay?: boolean;
  interval?: number;
  captureWheel?: boolean;
  selectionRequest?: { index: number } | null;
  onChange?: (index: number, item: FlexCarouselItem) => void;
  onSelect?: (index: number, item: FlexCarouselItem) => void;
  onFocusChange?: (isFocused: boolean, index: number) => void;
  className?: string;
  style?: CSSProperties;
}

declare function FlexCarousel(props: FlexCarouselProps): ReactElement;

export default FlexCarousel;
