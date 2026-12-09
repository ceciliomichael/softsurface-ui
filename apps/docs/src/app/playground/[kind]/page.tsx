import { Suspense } from "react";
import { notFound } from "next/navigation";
import Docs from "../../../components/Docs";
import { playgroundPages } from "../../../content/routes";

type Props = { params: Promise<{ kind: string }> };
export function generateStaticParams() {
  return playgroundPages.map((page) => ({
    kind: page.path.split("/").at(-1)!,
  }));
}
export async function generateMetadata({ params }: Props) {
  const { kind } = await params;
  const page = playgroundPages.find(
    (page) => page.path === "/playground/" + kind,
  );
  if (!page) notFound();
  return {
    title: page.name + " | SoftSurfaceUI",
    description: page.description,
    ...(process.env.NEXT_PUBLIC_DOCS_URL
      ? { alternates: { canonical: page.path } }
      : {}),
  };
}
export default function Page({ params }: Props) {
  return (
    <Suspense
      fallback={
        <main aria-busy="true" style={{ padding: 32 }}>
          <p role="status">Loading playground…</p>
        </main>
      }
    >
      <RouteContent params={params} />
    </Suspense>
  );
}

async function RouteContent({ params }: Props) {
  const { kind } = await params;
  const page = playgroundPages.find(
    (page) => page.path === "/playground/" + kind,
  );
  if (!page) notFound();
  return <Docs initialPage={page.id} />;
}
