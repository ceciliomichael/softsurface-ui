import type { ComponentType } from "react";
export interface ComponentExample {
  id: string;
  name: string;
  group: string;
  description: string;
  code: string;
  api: string[][];
  Preview: ComponentType;
}
