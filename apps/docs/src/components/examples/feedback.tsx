"use client";
import { useState } from "react";
import { Alert, Toast, Spinner, Button } from "../../../../../packages/ui/src";
import type { ComponentExample } from "./types";
function AlertPreview() {
  return (
    <div className="example-fields">
      <Alert title="Scheduled maintenance">Services may restart tonight.</Alert>
      <Alert title="Deployment complete" tone="success">
        Your application is running.
      </Alert>
      <Alert title="Storage nearing capacity" tone="warning">
        Review your storage usage.
      </Alert>
      <Alert title="Connection failed" tone="danger">
        Check your credentials and retry.
      </Alert>
    </div>
  );
}
function ToastPreview() {
  const [open, setOpen] = useState(false);
  const [withDescription, setWithDescription] = useState(false);
  function notify(descriptive: boolean) {
    setWithDescription(descriptive);
    setOpen(true);
  }
  return (
    <div className="example-row">
      <Button onClick={() => notify(false)}>Title only</Button>
      <Button onClick={() => notify(true)}>With description</Button>
      <Toast
        open={open}
        onOpenChange={setOpen}
        title="Changes saved"
        description={
          withDescription ? "Your preferences have been updated." : undefined
        }
      />
    </div>
  );
}
function SpinnerPreview() {
  return (
    <div className="example-row">
      <Spinner size="sm" />
      <Spinner />
      <Spinner size="lg" />
      <Button disabled>
        <Spinner size="sm" />
        Saving...
      </Button>
    </div>
  );
}
export const feedbackExamples: ComponentExample[] = [
  {
    id: "alert",
    name: "Alert",
    group: "Feedback",
    description: "Communicate status or an important issue within the page.",
    code: '<Alert tone="success" title="Deployment complete">Your application is running.</Alert>',
    api: [
      ["title", "string", "required"],
      ["tone", "neutral | success | warning | danger", "neutral"],
      ["children", "ReactNode", "optional"],
    ],
    Preview: AlertPreview,
  },
  {
    id: "toast",
    name: "Toast",
    group: "Feedback",
    description:
      "Show a dismissible notification without interrupting the current task.",
    code: '<Toast open={open} onOpenChange={setOpen} title="Changes saved" />',
    api: [
      ["open / defaultOpen", "boolean", "false"],
      ["title", "string", "required"],
      ["description", "string", "optional"],
      ["onOpenChange", "(open: boolean) => void", "optional"],
      ["duration", "number (milliseconds; 0 keeps it visible)", "0"],
    ],
    Preview: ToastPreview,
  },
  {
    id: "spinner",
    name: "Spinner",
    group: "Feedback",
    description: "Indicate ongoing work with an accessible loading status.",
    code: '<Spinner size="md" label="Loading projects" />',
    api: [
      ["size", "sm | md | lg", "md"],
      ["label", "string", "Loading"],
    ],
    Preview: SpinnerPreview,
  },
];
