"use client";
import { useState } from "react";
import Link from "next/link";
import { pathFor } from "../../content/routes";
import type { DocumentResource } from "../../content/types";
import { DocumentActions } from "../reference/DocumentActions";
import {
  Card,
  Input,
  Button,
  IconButton,
  Badge,
  Switch,
  Checkbox,
  Progress,
  Avatar,
  Textarea,
  Tabs,
  Separator,
  Resizable,
  ResizablePanel,
  ResizableHandle,
} from "../../../../../packages/ui/src";
import {
  LuSearch,
  LuLayoutGrid,
  LuList,
  LuArrowUpRight,
  LuFileText,
  LuWorkflow,
  LuLayers,
  LuChartNoAxesCombined,
} from "react-icons/lu";
import { componentEntries, groups } from "../navigation";
import s from "./DocsPages.module.css";
function Thumbnail({
  id,
  group,
  name,
}: {
  id: string;
  group: string;
  name: string;
}) {
  // Only small, inexpensive real controls are mounted in the directory.
  switch (id) {
    case "button":
      return <Button variant="primary">Create project</Button>;
    case "icon-button":
      return (
        <IconButton label="Settings" variant="secondary">
          <LuLayers />
        </IconButton>
      );
    case "input":
      return (
        <Input placeholder="Search projects..." leadingIcon={<LuSearch />} />
      );
    case "textarea":
      return <Textarea placeholder="Write something..." rows={2} />;
    case "badge":
      return (
        <div className="example-row">
          <Badge tone="success">Ready</Badge>
          <Badge>Draft</Badge>
        </div>
      );
    case "switch":
      return <Switch label="Notifications" defaultChecked />;
    case "checkbox":
      return <Checkbox label="Completed" defaultChecked />;
    case "progress":
      return <Progress label="Progress" value={68} />;
    case "avatar":
      return (
        <div className="example-row">
          <Avatar name="Alex Morgan" />
          <Avatar name="Jamie Lee" />
        </div>
      );
    case "card":
      return (
        <Card>
          <small>Active projects</small>
          <div className={s.metricValue}>24</div>
        </Card>
      );
    case "tabs":
      return (
        <Tabs
          label="Sample tabs"
          defaultValue="overview"
          items={[
            { value: "overview", label: "Overview", content: null },
            { value: "activity", label: "Activity", content: null },
          ]}
        />
      );
    case "resizable":
      return (
        <Resizable
          style={{
            width: "100%",
            height: 54,
            border: "1px solid var(--ss-line)",
            borderRadius: "var(--ss-control-radius)",
            overflow: "hidden",
          }}
        >
          <ResizablePanel style={{ padding: 8 }}>Editor</ResizablePanel>
          <ResizableHandle aria-label="Resize sample panels" />
          <ResizablePanel style={{ padding: 8 }}>Preview</ResizablePanel>
        </Resizable>
      );
    case "separator":
      return (
        <div style={{ width: "100%", display: "grid", gap: 9 }}>
          <span>General</span>
          <Separator />
          <span>Settings</span>
        </div>
      );
    default:
      return (
        <div className={s.thumbnailFallback}>
          {group === "Diagram" ? (
            <LuWorkflow size={25} />
          ) : group === "Charts" ? (
            <LuChartNoAxesCombined size={25} />
          ) : group === "Markdown" ? (
            <LuFileText size={25} />
          ) : (
            <LuLayers size={25} />
          )}
          <span>{name}</span>
        </div>
      );
  }
}
export function CatalogPage({ resource }: { resource?: DocumentResource }) {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("All");
  const [view, setView] = useState("grid");
  const visible = componentEntries.filter(
    (item) =>
      (group === "All" || item.group === group) &&
      (item.name + " " + item.description + " " + item.group)
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <div className={s.catalog}>
      <div className="eyebrow">Library / Explore</div>
      <div className={s.pageTitle}>
        <h1>Component catalog</h1>
        {resource && <DocumentActions resource={resource} />}
      </div>
      <p className="lead">
        Explore components, previews, variants and usage examples.
      </p>

      <div className={s.catalogToolbar}>
        <Input
          aria-label="Search component catalog"
          placeholder="Search components..."
          leadingIcon={<LuSearch />}
          value={query}
          onValueChange={setQuery}
        />
        <div className={s.viewButtons}>
          <IconButton
            label="Grid view"
            size="sm"
            variant="ghost"
            aria-pressed={view === "grid"}
            onClick={() => setView("grid")}
          >
            <LuLayoutGrid />
          </IconButton>
          <IconButton
            label="List view"
            size="sm"
            variant="ghost"
            aria-pressed={view === "list"}
            onClick={() => setView("list")}
          >
            <LuList />
          </IconButton>
        </div>
      </div>
      <div className={s.filters} aria-label="Component categories">
        {["All", ...groups].map((name) => (
          <Button
            key={name}
            size="sm"
            variant="ghost"
            aria-pressed={group === name}
            onClick={() => setGroup(name)}
          >
            {name}
          </Button>
        ))}
      </div>
      <p className={s.resultsCount} role="status">
        {visible.length} of {componentEntries.length} components
      </p>
      {groups
        .filter((name) => visible.some((item) => item.group === name))
        .map((name) => (
          <section key={name} className={s.catalogGroup}>
            <h2>{name}</h2>
            <div className={view === "grid" ? s.catalogGrid : s.catalogList}>
              {visible
                .filter((item) => item.group === name)
                .map((item) => (
                  <Card key={item.id} className={s.catalogCard}>
                    {view === "grid" && (
                      <div className={s.thumbnail} inert aria-hidden="true">
                        <Thumbnail
                          id={item.id}
                          group={item.group}
                          name={item.name}
                        />
                      </div>
                    )}
                    <div className={s.catalogDetails}>
                      <div>
                        <h3>
                          <Link prefetch={false} href={pathFor(item.id)}>
                            {item.name}
                          </Link>
                        </h3>
                        <LuArrowUpRight size={15} />
                      </div>
                      <p>{item.description}</p>
                    </div>
                  </Card>
                ))}
            </div>
          </section>
        ))}
      <footer className={s.catalogFootnote}>
        Looking for aliases or primitives?{" "}
        <a href="/docs/registry.json">Registry reference</a> or search
        documentation.
      </footer>
      {!visible.length && (
        <Card>No matching components. Try another search or category.</Card>
      )}
    </div>
  );
}
