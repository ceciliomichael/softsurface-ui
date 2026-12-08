"use client";
import { useState } from "react";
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
} from "react-icons/lu";
import { componentEntries } from "../navigation";
import s from "./DocsPages.module.css";

const paths = [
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
            <span /> React · CSS Modules · Source-owned
          </div>
          <h1>
            Build with a<br />
            softer surface.
          </h1>
          <p>
            A reusable design system for calm, consistent interfaces. Own the
            source, compose the details, and make it yours.
          </p>
          <div className="hero-actions">
            <a className="hero-link" href="#components">
              Explore components <LuArrowRight />
            </a>
            <a className="secondary-link" href="#installation">
              Get started
            </a>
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
          <span>{componentEntries.length} documented entries</span>
        </div>
        <div className={s.pathGrid}>
          {paths.map(({ id, name, description, icon: Icon }) => (
            <a href={"#" + id} key={id}>
              <Card>
                <div className={s.pathIcon}>
                  <Icon size={22} />
                  <LuArrowUpRight size={15} />
                </div>
                <h3>{name}</h3>
                <p>{description}</p>
              </Card>
            </a>
          ))}
        </div>
      </section>
      <section className={s.overviewSection}>
        <div className={s.sectionHeading}>
          <div>
            <span className="eyebrow">Interactive workspace</span>
            <h2>Try it before you install.</h2>
          </div>
          <a href="#playground" className={s.inlineLink}>
            Open playground <LuArrowRight />
          </a>
        </div>
        <div className={s.workspaceCards}>
          <a href="#playground">
            <Card>
              <LuFileText size={24} />
              <h3>Markdown mode</h3>
              <p>Write and render rich documents side by side.</p>
              <span>
                Start editing <LuArrowRight />
              </span>
            </Card>
          </a>
          <a href="#diagram-playground">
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
          </a>
          <a href="#chart-playground">
            <Card>
              <LuChartNoAxesCombined size={24} />
              <h3>Charts mode</h3>
              <p>Customize XY, pie and Gantt charts.</p>
              <span>
                Start editing <LuArrowRight />
              </span>
            </Card>
          </a>
        </div>
      </section>
    </div>
  );
}
