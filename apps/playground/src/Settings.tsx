import { useState } from "react";
import {
  Accordion,
  Alert,
  Button,
  Card,
  Checkbox,
  FormField,
  Input,
  NumberInput,
  Questionnaire,
  RadioGroup,
  Separator,
  Slider,
  Switch,
  Tabs,
  type QuestionnaireAnswers,
} from "../../../packages/ui/src";

export function Settings({
  dark,
  onThemeChange,
  notify,
}: {
  dark: boolean;
  onThemeChange: (value: boolean) => void;
  notify: (message: string) => void;
}) {
  const [tab, setTab] = useState("general");
  const [workspace, setWorkspace] = useState("Personal workspace");
  const [emails, setEmails] = useState(true);
  const [reports, setReports] = useState(true);
  const [frequency, setFrequency] = useState("weekly");
  const [retention, setRetention] = useState<number | null>(30);
  const [volume, setVolume] = useState(60);
  const [answers, setAnswers] = useState<QuestionnaireAnswers>({
    channels: ["email"],
    digest: "weekly",
  });
  return (
    <Card className="stack">
      <div className="section-heading">
        <div>
          <h2>Workspace settings</h2>
          <p>Manage your preferences and reporting.</p>
        </div>
        <Button variant="primary" onClick={() => notify("Preferences saved")}>
          Save changes
        </Button>
      </div>
      <Tabs
        label="Settings sections"
        value={tab}
        onValueChange={setTab}
        items={[
          {
            value: "general",
            label: "General",
            content: (
              <div className="settings-grid">
                <div className="stack">
                  <FormField label="Workspace name" htmlFor="workspace-name">
                    <Input
                      id="workspace-name"
                      value={workspace}
                      onValueChange={setWorkspace}
                    />
                  </FormField>
                  <Separator />
                  <Switch
                    label="Dark appearance"
                    checked={dark}
                    onCheckedChange={onThemeChange}
                  />
                  <Switch
                    label="Email notifications"
                    checked={emails}
                    onCheckedChange={setEmails}
                  />
                  <Checkbox
                    label="Include weekly reports"
                    checked={reports}
                    onCheckedChange={setReports}
                  />
                </div>
                <div className="stack">
                  <FormField label="Retention (days)" htmlFor="retention">
                    <NumberInput
                      id="retention"
                      value={retention}
                      onValueChange={setRetention}
                      min={1}
                      max={365}
                    />
                  </FormField>
                  <Slider
                    label="Notification volume"
                    value={volume}
                    onValueChange={setVolume}
                  />
                  <RadioGroup
                    label="Report frequency"
                    value={frequency}
                    onValueChange={setFrequency}
                    options={[
                      { value: "daily", label: "Daily" },
                      { value: "weekly", label: "Weekly" },
                      { value: "monthly", label: "Monthly" },
                    ]}
                  />
                </div>
              </div>
            ),
          },
          {
            value: "reports",
            label: "Reports",
            content: (
              <div className="stack">
                <Questionnaire
                  questions={[
                    {
                      id: "channels",
                      label: "Delivery channels",
                      type: "multiple",
                      options: [
                        { value: "email", label: "Email" },
                        { value: "dashboard", label: "Dashboard" },
                      ],
                    },
                    {
                      id: "digest",
                      label: "Digest frequency",
                      type: "single",
                      options: [
                        { value: "daily", label: "Daily" },
                        { value: "weekly", label: "Weekly" },
                      ],
                    },
                  ]}
                  value={answers}
                  onValueChange={setAnswers}
                />
              </div>
            ),
          },
          {
            value: "help",
            label: "Help",
            content: (
              <Accordion
                defaultValue={["source"]}
                items={[
                  {
                    id: "source",
                    title: "Where is workspace data stored?",
                    content:
                      "This demo keeps its sample data in React state. No backend is required.",
                  },
                  {
                    id: "theme",
                    title: "How do I customize the theme?",
                    content:
                      "Change the shared CSS custom properties or edit the local CSS Modules.",
                  },
                ]}
              />
            ),
          },
        ]}
      />
      <Alert title="Local demo" tone="neutral">
        Changes are applied to this preview only.
      </Alert>
    </Card>
  );
}
