import { useState } from "react";
import {
  Avatar,
  Badge,
  Button,
  Card,
  EmptyState,
  Input,
  Table,
} from "../../../packages/ui/src";
import { members } from "./data";

export function Team() {
  const [query, setQuery] = useState("");
  const filtered = members.filter((member) =>
    (member.name + " " + member.role)
      .toLowerCase()
      .includes(query.toLowerCase()),
  );
  return (
    <Card className="stack">
      <div className="section-heading">
        <div>
          <h2>Team members</h2>
          <p>People working in your workspace.</p>
        </div>
        <Badge>{members.length} members</Badge>
      </div>
      <Input
        aria-label="Search members"
        placeholder="Search team..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      {filtered.length ? (
        <Table columns={["Name", "Role", "Email", "Status"]}>
          {filtered.map((member) => (
            <tr key={member.email}>
              <td>
                <div className="owner">
                  <Avatar name={member.name} />
                  <strong>{member.name}</strong>
                </div>
              </td>
              <td>{member.role}</td>
              <td>{member.email}</td>
              <td>
                <Badge tone="success">Active</Badge>
              </td>
            </tr>
          ))}
        </Table>
      ) : (
        <EmptyState
          title="No matching members"
          action={<Button onClick={() => setQuery("")}>Clear search</Button>}
        />
      )}
    </Card>
  );
}
