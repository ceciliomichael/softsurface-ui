import { useEffect, useState } from "react";
import {
  AlertDialog,
  Avatar,
  Badge,
  Button,
  ButtonGroup,
  Card,
  Checkbox,
  Dialog,
  Drawer,
  Dropdown,
  DropdownMenu,
  EmptyState,
  FormField,
  IconButton,
  Input,
  Pagination,
  Popover,
  Progress,
  Select,
  Skeleton,
  Slider,
  Spinner,
  Table,
  Textarea,
  Toggle,
  ToggleGroup,
  Tooltip,
} from "../../../packages/ui/src";
import { members, statusTone, type Project } from "./data";

interface Props {
  projects: Project[];
  onChange: (projects: Project[]) => void;
  notify: (message: string) => void;
  query: string;
  onQueryChange: (query: string) => void;
  createOpen: boolean;
  onCreateOpenChange: (open: boolean) => void;
}

export function Projects({
  projects,
  onChange,
  notify,
  query,
  onQueryChange,
  createOpen,
  onCreateOpenChange,
}: Props) {
  const [status, setStatus] = useState("all");
  const [pinned, setPinned] = useState(false);
  const [view, setView] = useState<string | null>("table");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [draft, setDraft] = useState<Project | null>(null);
  const [deleting, setDeleting] = useState<Project | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [owner, setOwner] = useState(members[0].name);
  useEffect(() => {
    if (!loading) return;
    const timer = setTimeout(() => {
      setLoading(false);
      notify("Projects refreshed");
    }, 650);
    return () => clearTimeout(timer);
  }, [loading, notify]);
  const filtered = projects.filter(
    (project) =>
      (status === "all" || project.status === status) &&
      (!pinned || project.pinned) &&
      (project.name + " " + project.description + " " + project.owner)
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  const pages = Math.max(1, Math.ceil(filtered.length / 4));
  const currentPage = Math.min(page, pages);
  const visible = filtered.slice((currentPage - 1) * 4, currentPage * 4);
  const closeCreate = () => onCreateOpenChange(false);
  function saveNew() {
    if (!name.trim()) return;
    onChange([
      ...projects,
      {
        id: Date.now(),
        name: name.trim(),
        description,
        owner,
        status: "Active",
        progress: 0,
        pinned: false,
      },
    ]);
    setName("");
    setDescription("");
    closeCreate();
    setPage(1);
    notify("Project created");
  }
  function menu(project: Project) {
    return (
      <DropdownMenu
        label="Actions"
        items={[
          {
            id: "edit",
            label: "Edit project",
            onSelect: () => setDraft({ ...project }),
          },
          {
            id: "duplicate",
            label: "Duplicate",
            onSelect: () => {
              onChange([
                ...projects,
                { ...project, id: Date.now(), name: project.name + " (copy)" },
              ]);
              notify("Project duplicated");
            },
          },
          {
            id: "delete",
            label: "Delete",
            danger: true,
            onSelect: () => setDeleting(project),
          },
        ]}
      />
    );
  }
  function pin(project: Project) {
    return (
      <Toggle
        label={project.pinned ? "Unpin project" : "Pin project"}
        iconOnly
        pressed={project.pinned}
        onPressedChange={(value) =>
          onChange(
            projects.map((item) =>
              item.id === project.id ? { ...item, pinned: value } : item,
            ),
          )
        }
      >
        <svg
          viewBox="0 0 24 24"
          fill={project.pinned ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9Z" />
        </svg>
      </Toggle>
    );
  }
  return (
    <Card className="projects-card">
      <div className="section-heading">
        <div>
          <h2>Projects</h2>
          <p>Track work across your workspace.</p>
        </div>
        <Badge>{filtered.length} projects</Badge>
      </div>
      <div className="toolbar">
        <Input
          aria-label="Search projects"
          placeholder="Search projects..."
          leadingIcon={
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
            >
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m16 16 5 5" strokeLinecap="round" />
            </svg>
          }
          value={query}
          onChange={(event) => {
            onQueryChange(event.target.value);
            setPage(1);
          }}
        />
        <Dropdown
          label="Project status"
          value={status}
          onChange={(value) => {
            setStatus(value);
            setPage(1);
          }}
          options={[
            { value: "all", label: "All statuses" },
            ...["Active", "In review", "Completed"].map((value) => ({
              value,
              label: value,
            })),
          ]}
        />
        <Popover
          label="Filters"
          align="end"
          triggerContent={
            <>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 6h16M7 12h10M10 18h4" />
                <circle cx="8" cy="6" r="2" fill="var(--ss-panel)" />
                <circle cx="15" cy="12" r="2" fill="var(--ss-panel)" />
              </svg>
              Filters
            </>
          }
        >
          <div className="stack">
            <strong>Project filters</strong>
            <Checkbox
              label="Pinned only"
              checked={pinned}
              onChange={(value) => {
                setPinned(value);
                setPage(1);
              }}
            />
            <Button
              onClick={() => {
                setStatus("all");
                setPinned(false);
                setPage(1);
              }}
            >
              Clear filters
            </Button>
          </div>
        </Popover>
        <ToggleGroup
          label="Project layout"
          type="single"
          iconOnly
          value={view}
          onChange={(next) => {
            if (next !== null) setView(next);
          }}
          items={[
            {
              value: "table",
              label: "Table view",
              icon: (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  aria-hidden="true"
                >
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                  <path d="M3 9h18M3 14h18M9 9v11" />
                </svg>
              ),
            },
            {
              value: "grid",
              label: "Grid view",
              icon: (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="7" height="7" rx="1.5" />
                  <rect x="14" y="3" width="7" height="7" rx="1.5" />
                  <rect x="3" y="14" width="7" height="7" rx="1.5" />
                  <rect x="14" y="14" width="7" height="7" rx="1.5" />
                </svg>
              ),
            },
          ]}
          variant="outline"
        />
        <Tooltip content="Refresh projects">
          <IconButton
            label="Refresh projects"
            disabled={loading}
            onClick={() => setLoading(true)}
          >
            {loading ? (
              <Spinner size="sm" />
            ) : (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
              >
                <path d="M20 11a8 8 0 1 0-2 6M20 4v7h-7" />
              </svg>
            )}
          </IconButton>
        </Tooltip>
      </div>
      {loading ? (
        <div className="stack loading-rows" aria-busy="true">
          {[1, 2, 3, 4].map((id) => (
            <Skeleton key={id} style={{ height: 48 }} />
          ))}
        </div>
      ) : visible.length === 0 ? (
        <EmptyState
          title="No projects found"
          description="Try another search or create a project."
          action={
            <Button
              onClick={() => {
                onQueryChange("");
                setStatus("all");
                setPinned(false);
              }}
            >
              Clear filters
            </Button>
          }
        />
      ) : view === "grid" ? (
        <div className="project-grid">
          {visible.map((project) => (
            <Card key={project.id} className="project-tile">
              <div className="section-heading">
                <strong>{project.name}</strong>
                {pin(project)}
              </div>
              <p>{project.description}</p>
              <Badge tone={statusTone(project.status)}>{project.status}</Badge>
              <Progress label="Progress" value={project.progress} />
              <div className="section-heading">
                <Avatar name={project.owner} />
                {menu(project)}
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Table columns={["Project", "Status", "Progress", "Owner", ""]}>
          {visible.map((project) => (
            <tr key={project.id}>
              <td>
                <div className="project-name">
                  {pin(project)}
                  <div>
                    <strong>{project.name}</strong>
                    <small>{project.description}</small>
                  </div>
                </div>
              </td>
              <td>
                <Badge tone={statusTone(project.status)}>
                  {project.status}
                </Badge>
              </td>
              <td>
                <div className="progress-cell">
                  <Progress
                    label={project.name + " progress"}
                    value={project.progress}
                  />
                </div>
              </td>
              <td>
                <div className="owner">
                  <Avatar name={project.owner} size="sm" />
                  <span>{project.owner}</span>
                </div>
              </td>
              <td>{menu(project)}</td>
            </tr>
          ))}
        </Table>
      )}
      <div className="section-heading pagination">
        <small>
          Showing {visible.length ? (currentPage - 1) * 4 + 1 : 0}–
          {Math.min(currentPage * 4, filtered.length)} of {filtered.length}
        </small>
        <Pagination page={currentPage} totalPages={pages} onChange={setPage} />
      </div>
      <Dialog
        open={createOpen}
        onClose={closeCreate}
        title="Create project"
        description="Add a new project to your workspace."
        actions={
          <ButtonGroup label="Create project actions">
            <Button onClick={closeCreate}>Cancel</Button>
            <Button variant="primary" disabled={!name.trim()} onClick={saveNew}>
              Create project
            </Button>
          </ButtonGroup>
        }
      >
        <div className="stack">
          <FormField label="Project name" htmlFor="new-name" required>
            <Input
              id="new-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </FormField>
          <FormField label="Description" htmlFor="new-description">
            <Textarea
              id="new-description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              rows={3}
            />
          </FormField>
          <FormField label="Owner" htmlFor="new-owner">
            <Select
              id="new-owner"
              label="Owner"
              value={owner}
              onChange={setOwner}
              options={members.map((member) => ({
                value: member.name,
                label: member.name,
              }))}
            />
          </FormField>
        </div>
      </Dialog>
      <Drawer
        title="Edit project"
        open={draft !== null}
        onClose={() => setDraft(null)}
        actions={
          <ButtonGroup label="Edit project actions">
            <Button onClick={() => setDraft(null)}>Cancel</Button>
            <Button
              variant="primary"
              disabled={!draft?.name.trim()}
              onClick={() => {
                if (!draft) return;
                onChange(
                  projects.map((item) => (item.id === draft.id ? draft : item)),
                );
                setDraft(null);
                notify("Project updated");
              }}
            >
              Save changes
            </Button>
          </ButtonGroup>
        }
      >
        {draft && (
          <div className="stack">
            <FormField label="Name" htmlFor="edit-name">
              <Input
                id="edit-name"
                value={draft.name}
                onChange={(event) =>
                  setDraft({ ...draft, name: event.target.value })
                }
              />
            </FormField>
            <FormField label="Description" htmlFor="edit-description">
              <Textarea
                id="edit-description"
                value={draft.description}
                onChange={(event) =>
                  setDraft({ ...draft, description: event.target.value })
                }
              />
            </FormField>
            <Select
              label="Status"
              value={draft.status}
              onChange={(value) =>
                setDraft({ ...draft, status: value as Project["status"] })
              }
              options={["Active", "In review", "Completed"].map((value) => ({
                value,
                label: value,
              }))}
            />
            <Slider
              label="Completion"
              value={draft.progress}
              onChange={(progress) => setDraft({ ...draft, progress })}
            />
          </div>
        )}
      </Drawer>
      <AlertDialog
        open={deleting !== null}
        title="Delete project?"
        description={`This will remove ${deleting?.name ?? "the project"} from this demo workspace.`}
        confirmLabel="Delete project"
        onClose={() => setDeleting(null)}
        onConfirm={() => {
          onChange(projects.filter((item) => item.id !== deleting?.id));
          setDeleting(null);
          notify("Project deleted");
        }}
      />
    </Card>
  );
}
