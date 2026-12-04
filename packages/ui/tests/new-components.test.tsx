import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Separator,
  Select,
  Questionnaire,
  Toggle,
  ToggleGroup,
  type QuestionnaireAnswers,
} from "../src";

afterEach(cleanup);

describe("new components", () => {
  it("exposes semantic separator orientation and hides decorative separators", () => {
    render(
      <>
        <Separator />
        <Separator orientation="vertical" />
        <Separator decorative />
      </>,
    );
    const separators = screen.getAllByRole("separator");
    expect(separators).toHaveLength(2);
    expect(separators[0].getAttribute("aria-orientation")).toBe("horizontal");
    expect(separators[1].getAttribute("aria-orientation")).toBe("vertical");
  });

  it("uses the custom menu while preserving controlled selection, native validation and form submission", async () => {
    const nativeChange = vi.fn();
    const options = [
      { value: "a", label: "Alpha" },
      { value: "b", label: "Beta" },
      { value: "c", label: "Disabled", disabled: true },
    ];
    function Example() {
      const [value, setValue] = useState("");
      return (
        <form aria-label="Settings">
          <Select
            label="Environment"
            name="environment"
            options={options}
            value={value}
            onValueChange={setValue}
            onChange={(event) =>
              nativeChange(event.currentTarget.value, event.type)
            }
            placeholder="Choose environment"
            required
          />
        </form>
      );
    }
    render(<Example />);
    const select = screen.getByRole("combobox", { name: "Environment" });
    const form = screen.getByRole("form", {
      name: "Settings",
    }) as HTMLFormElement;
    expect(select.tagName).toBe("BUTTON");
    act(() => {
      expect(form.checkValidity()).toBe(false);
    });
    expect(select.getAttribute("aria-invalid")).toBe("true");
    expect(document.activeElement).toBe(select);
    await userEvent.click(select);
    await userEvent.click(screen.getByRole("option", { name: "Disabled" }));
    expect(select.getAttribute("aria-expanded")).toBe("true");
    await userEvent.click(screen.getByRole("option", { name: "Beta" }));
    expect(select.textContent).toContain("Beta");
    expect(select.getAttribute("aria-expanded")).toBe("false");
    expect(form.checkValidity()).toBe(true);
    expect(select.getAttribute("aria-invalid")).toBeNull();
    expect(new FormData(form).get("environment")).toBe("b");
    expect(nativeChange).toHaveBeenCalledExactlyOnceWith("b", "change");
  });

  it("supports uncontrolled selection and disables interaction", async () => {
    const change = vi.fn();
    render(
      <>
        <Select
          label="Choice"
          options={[
            { value: "a", label: "A" },
            { value: "b", label: "B" },
          ]}
          defaultValue="a"
          onValueChange={change}
        />
        <Select
          label="Disabled choice"
          options={[
            { value: "a", label: "A" },
            { value: "b", label: "B" },
          ]}
          defaultValue="a"
          disabled
          onValueChange={change}
        />
      </>,
    );
    const choice = screen.getByRole("combobox", { name: "Choice" });
    await userEvent.click(choice);
    await userEvent.keyboard("{ArrowDown}{Enter}");
    expect(change).toHaveBeenCalledWith("b");
    await userEvent.click(
      screen.getByRole("combobox", { name: "Disabled choice" }),
    );
    expect(change).toHaveBeenCalledTimes(1);
  });

  it("updates single and multiple questionnaire answers independently", async () => {
    const change = vi.fn();
    function Example() {
      const [answers, setAnswers] = useState<QuestionnaireAnswers>({
        frequency: "daily",
        channels: ["email"],
      });
      return (
        <Questionnaire
          questions={[
            {
              id: "frequency",
              label: "Frequency",
              description: "Choose a report interval.",
              type: "single",
              options: [
                { value: "daily", label: "Daily" },
                { value: "weekly", label: "Weekly" },
              ],
            },
            {
              id: "channels",
              label: "Channels",
              type: "multiple",
              options: [
                { value: "email", label: "Email" },
                { value: "dashboard", label: "Dashboard" },
                { value: "sms", label: "SMS", disabled: true },
              ],
            },
          ]}
          value={answers}
          onValueChange={(next) => {
            setAnswers(next);
            change(next);
          }}
        />
      );
    }
    render(<Example />);
    const group = screen.getByRole("group", { name: "Frequency" });
    expect(
      document.getElementById(group.getAttribute("aria-describedby") ?? "")
        ?.textContent,
    ).toBe("Choose a report interval.");
    await userEvent.click(screen.getByRole("radio", { name: "Weekly" }));
    await userEvent.click(screen.getByRole("checkbox", { name: "Dashboard" }));
    expect(change).toHaveBeenLastCalledWith({
      frequency: "weekly",
      channels: ["email", "dashboard"],
    });
    await userEvent.click(screen.getByRole("checkbox", { name: "Email" }));
    expect(change).toHaveBeenLastCalledWith({
      frequency: "weekly",
      channels: ["dashboard"],
    });
    await userEvent.click(screen.getByRole("checkbox", { name: "SMS" }));
    expect(change).toHaveBeenCalledTimes(3);
  });

  it("toggles a pressed button with keyboard and preserves disabled state", async () => {
    const change = vi.fn();
    function Example() {
      const [pressed, setPressed] = useState(false);
      return (
        <>
          <Toggle
            label="Bold"
            pressed={pressed}
            onPressedChange={(next) => {
              change(next);
              setPressed(next);
            }}
          />
          <Toggle
            label="Disabled"
            pressed={false}
            disabled
            onPressedChange={change}
          />
        </>
      );
    }
    render(<Example />);
    const toggle = screen.getByRole("button", { name: "Bold" });
    await userEvent.tab();
    await userEvent.keyboard(" ");
    expect(toggle.getAttribute("aria-pressed")).toBe("true");
    await userEvent.keyboard("{Enter}");
    expect(toggle.getAttribute("aria-pressed")).toBe("false");
    await userEvent.click(screen.getByRole("button", { name: "Disabled" }));
    expect(change).toHaveBeenCalledTimes(2);
  });

  it("enforces single toggle selection and permits clearing it", async () => {
    function Example() {
      const [value, setValue] = useState<string | null>("list");
      return (
        <ToggleGroup
          label="Views"
          value={value}
          onValueChange={setValue}
          items={[
            { value: "list", label: "List" },
            { value: "grid", label: "Grid" },
          ]}
        />
      );
    }
    render(<Example />);
    const group = within(screen.getByRole("group", { name: "Views" }));
    await userEvent.click(group.getByRole("button", { name: "Grid" }));
    expect(
      group.getByRole("button", { name: "List" }).getAttribute("aria-pressed"),
    ).toBe("false");
    expect(
      group.getByRole("button", { name: "Grid" }).getAttribute("aria-pressed"),
    ).toBe("true");
    await userEvent.click(group.getByRole("button", { name: "Grid" }));
    expect(
      group.getByRole("button", { name: "Grid" }).getAttribute("aria-pressed"),
    ).toBe("false");
  });

  it("supports independent multiple toggle selection and accessible icon-only buttons", async () => {
    const change = vi.fn();
    function Example() {
      const [value, setValue] = useState<string[]>(["bold"]);
      return (
        <ToggleGroup
          label="Formatting"
          type="multiple"
          iconOnly
          value={value}
          onValueChange={(next) => {
            setValue(next);
            change(next);
          }}
          items={[
            { value: "bold", label: "Bold", icon: <svg aria-hidden="true" /> },
            {
              value: "italic",
              label: "Italic",
              icon: <svg aria-hidden="true" />,
            },
            {
              value: "disabled",
              label: "Disabled",
              icon: <svg aria-hidden="true" />,
              disabled: true,
            },
          ]}
        />
      );
    }
    render(<Example />);
    await userEvent.click(screen.getByRole("button", { name: "Italic" }));
    expect(change).toHaveBeenLastCalledWith(["bold", "italic"]);
    await userEvent.click(screen.getByRole("button", { name: "Bold" }));
    expect(change).toHaveBeenLastCalledWith(["italic"]);
    await userEvent.click(screen.getByRole("button", { name: "Disabled" }));
    expect(change).toHaveBeenCalledTimes(2);
  });
});
