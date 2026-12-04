import type { ComponentType } from "react";
export interface CustomizationExample {
  api: string[][];
  code: string;
  Preview: ComponentType;
  note?: string;
}
export type CustomizationExamples = Record<string, CustomizationExample>;
export const fieldVariant = ["variant", "default | outline | ghost", "default"];
export const sizes = ["size", "sm | md | lg", "md"];
export const dialogSizes = ["size", "sm | md | lg | xl | full", "md"];
export const iconPositions = [
  "iconPosition",
  "start | end | top | bottom",
  "start",
];
export const tones = [
  "tone",
  "neutral | success | warning | danger",
  "neutral",
];
export const fieldVariants = ["default", "outline", "ghost"] as const;
export const buttonVariants = [
  "primary",
  "secondary",
  "ghost",
  "destructive",
  "outline",
  "link",
] as const;
