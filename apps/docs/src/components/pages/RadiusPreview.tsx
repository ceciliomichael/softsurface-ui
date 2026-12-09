"use client";

import { useState, type CSSProperties } from "react";
import {
  Badge,
  Button,
  Card,
  Checkbox,
  Dropdown,
  Input,
  Progress,
  Slider,
  Tabs,
  Textarea,
} from "../../../../../packages/ui/src";
import { Code } from "../reference/ExamplePreview";

export function RadiusPreview() {
  const [radius, setRadius] = useState(8);
  const value = (base: number) => Math.round((base * radius) / 8) + "px";
  const tokens = {
    "--ss-control-radius": value(8),
    "--ss-card-radius": value(14),
    "--ss-group-radius": value(10),
    "--ss-menu-radius": value(12),
    "--ss-small-radius": value(6),
    "--ss-checkbox-radius": value(5),
    "--ss-tab-radius": value(7),
    "--ss-detail-radius": value(4),
    "--ss-inline-radius": value(3),
    "--ss-drawer-radius": value(0),
    "--ss-progress-radius": radius === 0 ? "0px" : "99px",
    "--ss-segment-radius": value(2),
    "--ss-track-radius": radius === 0 ? "0px" : "999px",
  };
  const css =
    ":root {\n" +
    Object.entries(tokens)
      .map(([key, v]) => "  " + key + ": " + v + ";")
      .join("\n") +
    "\n}";
  return (
    <div className="example-stack">
      <Slider
        label="Corner radius"
        min={0}
        max={24}
        value={radius}
        onValueChange={setRadius}
      />
      <div
        data-radius-preview=""
        style={
          { ...tokens, display: "grid", gap: 12, minWidth: 0 } as CSSProperties
        }
      >
        <Card>
          <div className="example-stack">
            <div className="example-row">
              <Button variant="primary">Save project</Button>
              <Button>Cancel</Button>
              <Badge tone="success" data-radius-badge="">
                Ready
              </Badge>
            </div>
            <Input aria-label="Sample project" placeholder="Project name" />
            <Dropdown
              label="Sample environment"
              defaultValue="prod"
              options={[
                { value: "prod", label: "Production" },
                { value: "dev", label: "Development" },
              ]}
            />
            <Checkbox label="Enable updates" defaultChecked />
            <Textarea
              aria-label="Sample source"
              defaultValue={"# Project\n\nReady to build."}
              rows={3}
            />
            <Tabs
              label="Sample sections"
              items={[
                {
                  value: "overview",
                  label: "Overview",
                  content: "Project overview",
                },
                {
                  value: "settings",
                  label: "Settings",
                  content: "Project settings",
                },
              ]}
            />
            <Progress label="Progress" value={65} />
          </div>
        </Card>
      </div>
      <Code code={css} language="css" />
    </div>
  );
}
