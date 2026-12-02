import { useCallback, useState } from "react";
import {
  Alert,
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  Card,
  IconButton,
  Progress,
  Separator,
  Switch,
  Toast,
} from "../../../packages/ui/src";
import { Projects } from "./Projects";
import { Settings } from "./Settings";
import { Team } from "./Team";
import { initialProjects, members } from "./data";

const sections = ["Overview", "Projects", "Team", "Settings"] as const;
type Section = (typeof sections)[number];

function Brand() {
  return (
    <div className="brand">
      <span className="brand-mark">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
        >
          <path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" />
        </svg>
      </span>
      <div>
        <strong>SoftSurfaceUI</strong>
        <small>Workspace demo</small>
      </div>
    </div>
  );
}
export default function App() {
  const [section, setSection] = useState<Section>("Overview");
  const [dark, setDark] = useState(false);
  const [projects, setProjects] = useState(initialProjects);
  const [query, setQuery] = useState("");
  const [createOpen, setCreateOpen] = useState(false);
  const [toast, setToast] = useState("");
  const notify = useCallback((message: string) => setToast(message), []);
  function theme(value: boolean) {
    setDark(value);
    document.documentElement.dataset.theme = value ? "dark" : "light";
  }
  const completed = projects.filter(
    (project) => project.status === "Completed",
  ).length;
  const active = projects.filter(
    (project) => project.status === "Active",
  ).length;
  const average = projects.length
    ? Math.round(
        projects.reduce((total, project) => total + project.progress, 0) /
          projects.length,
      )
    : 0;
  function create() {
    if (section !== "Overview" && section !== "Projects")
      setSection("Projects");
    setCreateOpen(true);
  }
  return (
    <div className="shell">
      <aside className="sidebar">
        <Brand />
        <div className="workspace-label">WORKSPACE</div>
        <nav aria-label="Workspace navigation">
          {sections.map((item, index) => (
            <Button
              key={item}
              className="nav-link"
              variant={section === item ? "secondary" : "ghost"}
              aria-current={section === item ? "page" : undefined}
              onClick={() => setSection(item)}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                {index === 0 ? (
                  <>
                    <rect x="3" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="3" width="7" height="7" rx="1" />
                    <rect x="3" y="14" width="7" height="7" rx="1" />
                    <rect x="14" y="14" width="7" height="7" rx="1" />
                  </>
                ) : index === 1 ? (
                  <path d="M3 7h7l2 2h9v11H3z" />
                ) : index === 2 ? (
                  <>
                    <circle cx="9" cy="8" r="3" />
                    <path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6m3 9v-2a6 6 0 0 0-2-4" />
                  </>
                ) : (
                  <>
                    <circle cx="12" cy="12" r="3" />
                    <path d="M12 2v4m0 12v4M2 12h4m12 0h4M5 5l3 3m8 8 3 3M5 19l3-3m8-8 3-3" />
                  </>
                )}
              </svg>
              {item}
            </Button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <Separator />
          <Switch label="Dark mode" checked={dark} onCheckedChange={theme} />
          <div className="profile">
            <Avatar name="Alex Morgan" />
            <div>
              <strong>Alex Morgan</strong>
              <small>Personal workspace</small>
            </div>
          </div>
        </div>
      </aside>
      <main className="main">
        <header className="top">
          <Breadcrumb items={[{ label: "Workspace" }, { label: section }]} />
          <div className="inline">
            <Badge>Demo workspace</Badge>
            <IconButton
              label={dark ? "Use light theme" : "Use dark theme"}
              variant="ghost"
              onClick={() => theme(!dark)}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
              >
                {dark ? (
                  <>
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2" />
                  </>
                ) : (
                  <path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z" />
                )}
              </svg>
            </IconButton>
          </div>
        </header>
        <div className="page-heading">
          <div>
            <p className="eyebrow">SOFTSURFACEUI / WORKSPACE</p>
            <h1>{section === "Overview" ? "Workspace overview" : section}</h1>
            <p>
              {section === "Overview"
                ? "Keep projects, people and preferences in one place."
                : section === "Projects"
                  ? "Organize your work and track progress."
                  : section === "Team"
                    ? "A shared space for everyone on your team."
                    : "Make your workspace your own."}
            </p>
          </div>
          <Button variant="primary" onClick={create}>
            + New project
          </Button>
        </div>
        {section === "Overview" && (
          <>
            <div className="metrics">
              {[
                {
                  label: "Active projects",
                  value: active,
                  detail: "Currently in progress",
                },
                {
                  label: "Completed",
                  value: completed,
                  detail: "Ready for handoff",
                },
                {
                  label: "Team members",
                  value: members.length,
                  detail: "Across all projects",
                },
                {
                  label: "Average progress",
                  value: average + "%",
                  detail: "Across your workspace",
                },
              ].map((metric) => (
                <Card key={metric.label} className="metric">
                  <span>{metric.label}</span>
                  <strong>{metric.value}</strong>
                  <small>{metric.detail}</small>
                </Card>
              ))}
            </div>
            <div className="overview-strip">
              <Alert title="Workspace is up to date" tone="success">
                All changes in this interactive demo are local.
              </Alert>
            </div>
          </>
        )}
        <div hidden={section !== "Overview" && section !== "Projects"}>
          <Projects
            projects={projects}
            onChange={setProjects}
            notify={notify}
            query={query}
            onQueryChange={setQuery}
            createOpen={createOpen}
            onCreateOpenChange={setCreateOpen}
          />
        </div>
        {section === "Overview" && (
          <div className="lower-grid">
            <Card className="stack">
              <div className="section-heading">
                <div>
                  <h2>Workspace health</h2>
                  <p>Progress at a glance</p>
                </div>
                <Badge tone="success">On track</Badge>
              </div>
              <Progress label="Overall completion" value={average} />
              <Separator />
              <div className="section-heading">
                <small>Completed projects</small>
                <strong>
                  {completed} / {projects.length}
                </strong>
              </div>
            </Card>
            <Card className="stack">
              <div className="section-heading">
                <div>
                  <h2>Team</h2>
                  <p>People behind the work</p>
                </div>
                <Button size="sm" onClick={() => setSection("Team")}>
                  View team
                </Button>
              </div>
              {members.slice(0, 2).map((member) => (
                <div key={member.name} className="owner">
                  <Avatar name={member.name} />
                  <div>
                    <strong>{member.name}</strong>
                    <small>{member.role}</small>
                  </div>
                </div>
              ))}
            </Card>
          </div>
        )}
        {section === "Team" && <Team />}
        {section === "Settings" && (
          <Settings dark={dark} onThemeChange={theme} notify={notify} />
        )}
        <footer className="page-footer">
          <span>SoftSurfaceUI</span>
          <span>React · CSS Modules · source-owned components</span>
        </footer>
      </main>
      <Toast
        open={Boolean(toast)}
        title={toast}
        description="Your demo workspace has been updated."
        duration={4000}
        onOpenChange={(open) => {
          if (!open) setToast("");
        }}
      />
    </div>
  );
}
