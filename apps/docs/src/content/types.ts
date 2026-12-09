export interface PropertyReference {
  name: string;
  type: string;
  defaultValue: string;
  description: string;
}
export interface ExportReference {
  symbol: string;
  typeName: string;
  props: PropertyReference[];
}
export interface ComponentReference {
  id: string;
  name: string;
  group: string;
  description: string;
  preview: boolean;
  entry: string;
  exports: string[];
  installIds: string[];
  dependencies: Record<string, { version: string; dev?: boolean }>;
  hasIcons: boolean;
  target: string;
  api: ExportReference[];
  manual: string[][];
  primaryType: string;
  usage: string;
  variantUsage: string;
  note: string;
}
export interface DocumentResource {
  id: string;
  title: string;
  group: string;
  path: string;
  markdownPath: string;
  description: string;
  content: string;
}
