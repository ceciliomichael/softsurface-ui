import "server-only";
import generated from "./generated.json";
import type { ComponentReference, DocumentResource } from "./types";

export const documents: DocumentResource[] = generated.pages;
export const sourceVersion = generated.version;
const components = generated.components as ComponentReference[];
export function getDocument(path: string) {
  return documents.find((page) => page.path === path);
}
export function getComponent(id: string) {
  return components.find((component) => component.id === id);
}
export function pageMetadata(page: DocumentResource) {
  return {
    title: page.title + " | SoftSurfaceUI",
    description:
      page.description || page.title + " reference for SoftSurfaceUI.",
    alternates: {
      ...(process.env.NEXT_PUBLIC_DOCS_URL ? { canonical: page.path } : {}),
      types: { "text/markdown": page.markdownPath },
    },
  };
}
