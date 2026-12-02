export interface Project {
  id: number;
  name: string;
  description: string;
  status: "Active" | "In review" | "Completed";
  progress: number;
  owner: string;
  pinned: boolean;
}

export const initialProjects: Project[] = [
  {
    id: 1,
    name: "Relay dashboard",
    description: "Observability and tracing",
    status: "Active",
    progress: 76,
    owner: "Alex Morgan",
    pinned: true,
  },
  {
    id: 2,
    name: "Website redesign",
    description: "Brand and landing pages",
    status: "In review",
    progress: 48,
    owner: "Jamie Lee",
    pinned: false,
  },
  {
    id: 3,
    name: "Mobile application",
    description: "Customer experience",
    status: "Active",
    progress: 89,
    owner: "Sam Kim",
    pinned: true,
  },
  {
    id: 4,
    name: "Design system",
    description: "Shared components and tokens",
    status: "Completed",
    progress: 100,
    owner: "Alex Morgan",
    pinned: false,
  },
  {
    id: 5,
    name: "API integration",
    description: "Platform infrastructure",
    status: "Active",
    progress: 32,
    owner: "Jordan Rivera",
    pinned: false,
  },
  {
    id: 6,
    name: "Onboarding flow",
    description: "First-run experience",
    status: "In review",
    progress: 64,
    owner: "Jamie Lee",
    pinned: false,
  },
];

export const members = [
  { name: "Alex Morgan", role: "Design lead", email: "alex@example.com" },
  { name: "Jamie Lee", role: "Frontend engineer", email: "jamie@example.com" },
  { name: "Sam Kim", role: "Product designer", email: "sam@example.com" },
  {
    name: "Jordan Rivera",
    role: "Backend engineer",
    email: "jordan@example.com",
  },
];

export function statusTone(status: Project["status"]) {
  if (status === "Completed") return "success";
  if (status === "In review") return "warning";
  return "neutral";
}
