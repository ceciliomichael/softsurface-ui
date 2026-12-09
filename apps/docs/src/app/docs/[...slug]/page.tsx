import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import Docs from "../../../components/Docs";
import {
  documents,
  getDocument,
  getComponent,
  pageMetadata,
  sourceVersion,
} from "../../../content/manifest";

type Props = { params: Promise<{ slug: string[] }> };
export function generateStaticParams() {
  return documents
    .filter((page) => page.path.startsWith("/docs/"))
    .map((page) => ({ slug: page.path.slice(6).split("/") }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  if (slug.join("/") === "skills") redirect("/docs/ai");
  const page = getDocument("/docs/" + slug.join("/"));
  if (!page) notFound();
  return pageMetadata(page);
}
export default function Page({ params }: Props) {
  return (
    <Suspense
      fallback={
        <main aria-busy="true" style={{ padding: 32 }}>
          <p role="status">Loading documentation…</p>
        </main>
      }
    >
      <RouteContent params={params} />
    </Suspense>
  );
}

async function RouteContent({ params }: Props) {
  const { slug } = await params;
  if (slug.join("/") === "skills") redirect("/docs/ai");
  const page = getDocument("/docs/" + slug.join("/"));
  if (!page) notFound();
  return (
    <Docs
      initialPage={page.id}
      resource={page}
      component={getComponent(page.id)}
      sourceVersion={sourceVersion}
    />
  );
}
