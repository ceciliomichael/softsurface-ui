"use client";
import { useState } from "react";
import Link from "next/link";
import { pathFor } from "../../content/routes";
import index from "../../content/index.generated.json";
import {
  Card,
  Button,
  Badge,
  Input,
  Switch,
  Avatar,
  Progress,
  CodeBlock,
  IconButton,
} from "../../../../../packages/ui/src";
import {
  LuArrowRight,
  LuLayers,
  LuFileText,
  LuWorkflow,
  LuChartNoAxesCombined,
  LuPalette,
  LuSearch,
  LuPlus,
  LuCheck,
  LuArrowUpRight,
  LuBot,
} from "react-icons/lu";
import { componentEntries } from "../navigation";
import s from "./DocsPages.module.css";

const paths = [
  {
    id: "ai",
    name: "Agent integration",
    description:
      "Install the official skill or read machine-readable documentation.",
    icon: LuBot,
  },
  {
    id: "components",
    name: "UI components",
    description: "Explore controls, navigation, forms and surfaces.",
    icon: LuLayers,
  },
  {
    id: "markdown-playground",
    name: "Markdown",
    description: "Edit rich documents, code, math and content extensions.",
    icon: LuFileText,
  },
  {
    id: "diagram-playground",
    name: "Diagrams",
    description: "Build native UML, flowcharts and relationship diagrams.",
    icon: LuWorkflow,
  },
  {
    id: "chart-playground",
    name: "Charts",
    description: "Visualize data and schedules with custom colors.",
    icon: LuChartNoAxesCombined,
  },
  {
    id: "theming",
    name: "Foundations",
    description: "Make the design system your own with shared tokens.",
    icon: LuPalette,
  },
];
export function OverviewPage() {
  const [query, setQuery] = useState("");
  const [projects, setProjects] = useState([
    ["Design system", "In progress"],
    ["Documentation", "In review"],
    ["Release notes", "Complete"],
  ]);
  const [saved, setSaved] = useState(false);
  return (
    <div className={s.overview}>
      <section className={s.hero}>
        <div className={s.heroCopy}>
          <div className={s.kicker}>
            <span /> React · CSS Modules · Human and agent ready
          </div>
          <h1>
            Build with a<br />
            softer surface.
          </h1>
          <p>
            Source-owned React components for calm, consistent interfaces. Copy
            the code, make it yours, and build with your preferred agent.
          </p>
          <div className="hero-actions">
            <Link className="hero-link" href="/docs/components">
              Explore components <LuArrowRight />
            </Link>
            <Link className="secondary-link" href="/docs/installation">
              Get started
            </Link>
          </div>
          <div className={s.install}>
            <CodeBlock code="npx softsurface-ui@latest init" language="bash" />
          </div>
        </div>
        <div
          className={s.showcase}
          aria-label="Interactive SoftSurfaceUI showcase"
        >
          <Card className={s.showcaseMain}>
            <div className={s.showcaseHeading}>
              <div>
                <small>Workspace / Overview</small>
                <h2>Studio projects</h2>
              </div>
              <Avatar name="Alex Morgan" />
            </div>
            <div className={s.showcaseSearch}>
              <Input
                aria-label="Search sample projects"
                placeholder="Search projects..."
                leadingIcon={<LuSearch />}
                value={query}
                onValueChange={setQuery}
              />
              <IconButton
                label="New sample project"
                variant="primary"
                onClick={() => {
                  setProjects((old) => [
                    ...old,
                    ["Project " + (old.length + 1), "Draft"],
                  ]);
                  setQuery("");
                }}
              >
                <LuPlus />
              </IconButton>
            </div>
            <div className={s.projectRows}>
              {projects
                .filter(([name]) =>
                  name.toLowerCase().includes(query.toLowerCase()),
                )
                .map(([name, status]) => (
                  <div key={name}>
                    <div className={s.projectMark}>
                      <LuLayers />
                    </div>
                    <strong>{name}</strong>
                    <Badge tone={status === "Complete" ? "success" : "neutral"}>
                      {status}
                    </Badge>
                  </div>
                ))}
              {!projects.some(([name]) =>
                name.toLowerCase().includes(query.toLowerCase()),
              ) && <p>No matching projects.</p>}
            </div>
          </Card>
          <div className={s.showcaseLower}>
            <Card>
              <small>Release readiness</small>
              <div className={s.metricValue}>
                78<span>%</span>
              </div>
              <Progress label="Release progress" value={78} showValue={false} />
            </Card>
            <Card>
              <small>Workspace preferences</small>
              <div className={s.preferences}>
                <Switch
                  label="Notifications"
                  defaultChecked
                  onCheckedChange={() => setSaved(false)}
                />
                <Switch
                  label="Weekly summary"
                  onCheckedChange={() => setSaved(false)}
                />
              </div>
              <Button
                size="sm"
                leadingIcon={<LuCheck />}
                onClick={() => setSaved(true)}
              >
                {saved ? "Saved" : "Save settings"}
              </Button>
            </Card>
          </div>
        </div>
      </section>
      <section className={s.overviewSection}>
        <div className={s.sectionHeading}>
          <div>
            <span className="eyebrow">Explore the system</span>
            <h2>Everything you need to build.</h2>
          </div>
          <span>
            {componentEntries.length} components · One official agent skill
          </span>
        </div>
        <div className={s.pathGrid}>
          {paths.map(({ id, name, description, icon: Icon }) => (
            <Link href={pathFor(id)} key={id}>
              <Card>
                <div className={s.pathIcon}>
                  <Icon size={22} />
                  <LuArrowUpRight size={15} />
                </div>
                <h3>{name}</h3>
                <p>{description}</p>
              </Card>
            </Link>
          ))}
        </div>
      </section>
      <section className={s.overviewSection}>
        <div className={s.sectionHeading}>
          <div>
            <span className="eyebrow">Interactive workspace</span>
            <h2>Try it before you install.</h2>
          </div>
          <Link href="/playground/markdown" className={s.inlineLink}>
            Open playground <LuArrowRight />
          </Link>
        </div>
        <div className={s.workspaceCards}>
          <Link href="/playground/markdown">
            <Card>
              <LuFileText size={24} />
              <h3>Markdown mode</h3>
              <p>Write and render rich documents side by side.</p>
              <span>
                Start editing <LuArrowRight />
              </span>
            </Card>
          </Link>
          <Link href="/playground/diagram">
            <Card>
              <LuWorkflow size={24} />
              <h3>Diagram mode</h3>
              <p>
                Explore diagrams, test syntax and copy or save PNG images in the
                same workspace.
              </p>
              <span>
                Start editing <LuArrowRight />
              </span>
            </Card>
          </Link>
          <Link href="/playground/chart">
            <Card>
              <LuChartNoAxesCombined size={24} />
              <h3>Charts mode</h3>
              <p>Customize XY, pie and Gantt charts.</p>
              <span>
                Start editing <LuArrowRight />
              </span>
            </Card>
          </Link>
        </div>
      </section>
      <footer className={s.docsFooter}>
        <span>SoftSurfaceUI · Source CLI {index.version}</span>
        <div>
          <Link href="/docs">Documentation</Link>
          <Link href="/docs/ai">Agent integration</Link>
          <a href="/llms.txt">llms.txt</a>
          <a href="/llms-full.txt">Full reference</a>
        </div>
      </footer>
    </div>
  );
}
