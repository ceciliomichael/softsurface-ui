import Docs from "../../components/Docs";
import {
  getDocument,
  pageMetadata,
  sourceVersion,
} from "../../content/manifest";

const resource = getDocument("/docs")!;
export const metadata = pageMetadata(resource);
export default function Page() {
  return (
    <Docs
      initialPage={resource.id}
      resource={resource}
      sourceVersion={sourceVersion}
    />
  );
}
