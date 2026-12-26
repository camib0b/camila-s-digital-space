import type { DetailedHTMLProps, HTMLAttributes } from "react";

type ElevenLabsConvaiAttributes = DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
  "agent-id"?: string;
  language?: string;
  layout?: "default" | "page" | "side-panel";
  "avatar-orb-color-1"?: string;
  "avatar-orb-color-2"?: string;
  "text-contents"?: string;
  "syntax-highlight-theme"?: "dark" | "light" | "auto";
  "mobile-fullscreen"?: "true" | "false";
};

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "elevenlabs-convai": ElevenLabsConvaiAttributes;
    }
  }
}

export {};
