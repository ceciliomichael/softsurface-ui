import { useRef, useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Input,
  Checkbox,
  RadioGroup,
  NumberInput,
  Slider,
  Tabs,
  Pagination,
  Accordion,
  DropdownMenu,
  Popover,
  Toast,
  Avatar,
} from "../src";

afterEach(cleanup);

describe("form controls", () => {
  it("keeps decorated inputs labeled, editable and accessible via their ref", async () => {
    function Example() {
      const ref = useRef<HTMLInputElement>(null);
      return (
        <>
          <label htmlFor="search">Search</label>
          <Input
            id="search"
            ref={ref}
            leadingIcon={<span>Search icon</span>}
            trailingIcon={<span>Lock icon</span>}
            aria-invalid="true"
          />
          <button type="button" onClick={() => ref.current?.focus()}>
            Focus search
          </button>
        </>
      );
    }
    render(<Example />);
    await userEvent.click(screen.getByRole("button", { name: "Focus search" }));
    const input = screen.getByRole("textbox", { name: "Search" });
    expect(document.activeElement).toBe(input);
    await userEvent.keyboard("Relay");
    expect((input as HTMLInputElement).value).toBe("Relay");
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(
      screen
        .getByText("Search icon")
        .parentElement?.getAttribute("aria-hidden"),
    ).toBe("true");
  });
  it("toggles an enabled checkbox and leaves a disabled one unchanged", async () => {
    const onChange = vi.fn();
    render(
      <>
        <Checkbox label="Enabled" onCheckedChange={onChange} />
        <Checkbox label="Disabled" disabled onCheckedChange={onChange} />
      </>,
    );
    await userEvent.click(screen.getByRole("checkbox", { name: "Enabled" }));
    expect(onChange).toHaveBeenCalledWith(true);
    await userEvent.click(screen.getByRole("checkbox", { name: "Disabled" }));
    expect(onChange).toHaveBeenCalledTimes(1);
  });
  it("toggles a checkbox using its visible label and keyboard", async () => {
    render(<Checkbox label="Weekly reports" defaultChecked />);
    const input = screen.getByRole("checkbox", {
      name: "Weekly reports",
    }) as HTMLInputElement;
    await userEvent.click(screen.getByText("Weekly reports"));
    expect(input.checked).toBe(false);
    await userEvent.keyboard(" ");
    expect(input.checked).toBe(true);
    expect(
      input.closest("label")?.querySelector("svg")?.getAttribute("viewBox"),
    ).toBe("0 0 14 14");
  });
  it("selects one radio option and clears the previous selection", async () => {
    function Example() {
      const [value, setValue] = useState("a");
      return (
        <RadioGroup
          label="Choice"
          value={value}
          onValueChange={setValue}
          options={[
            { value: "a", label: "A" },
            { value: "b", label: "B" },
          ]}
        />
      );
    }
    render(<Example />);
    await userEvent.click(screen.getByRole("radio", { name: "B" }));
    expect(
      (screen.getByRole("radio", { name: "B" }) as HTMLInputElement).checked,
    ).toBe(true);
    expect(
      (screen.getByRole("radio", { name: "A" }) as HTMLInputElement).checked,
    ).toBe(false);
  });
  it("clamps numeric button increments to the maximum and accepts an empty field", async () => {
    function Example() {
      const [value, setValue] = useState<number | null>(8);
      return (
        <NumberInput
          aria-label="Count"
          min={0}
          max={10}
          step={5}
          value={value}
          onValueChange={setValue}
        />
      );
    }
    render(<Example />);
    await userEvent.click(
      screen.getByRole("button", { name: "Increase value" }),
    );
    expect((screen.getByRole("spinbutton") as HTMLInputElement).value).toBe(
      "10",
    );
    expect(
      (
        screen.getByRole("button", {
          name: "Increase value",
        }) as HTMLButtonElement
      ).disabled,
    ).toBe(true);
    await userEvent.clear(screen.getByRole("spinbutton"));
    expect((screen.getByRole("spinbutton") as HTMLInputElement).value).toBe("");
  });
  it("reports a numeric slider value", () => {
    const onChange = vi.fn();
    render(<Slider label="Volume" value={25} onValueChange={onChange} />);
    fireEvent.change(screen.getByRole("slider", { name: "Volume" }), {
      target: { value: "50" },
    });
    expect(onChange).toHaveBeenCalledWith(50);
  });
  it("expands and collapses accordion content with keyboard and updates accessibility", async () => {
    render(
      <Accordion
        items={[
          {
            id: "one",
            title: "Details",
            content: <button type="button">Inside</button>,
          },
        ]}
      />,
    );
    const trigger = screen.getByRole("button", { name: "Details" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByRole("button", { name: "Inside" })).toBeTruthy();
    await userEvent.keyboard(" ");
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByRole("button", { name: "Inside" })).toBeNull();
  });
});
describe("navigation and overlays", () => {
  it("moves tabs with arrow keys, skips disabled tabs and exposes the selected panel", async () => {
    function Example() {
      const [value, setValue] = useState("a");
      return (
        <Tabs
          label="Views"
          value={value}
          onValueChange={setValue}
          items={[
            { value: "a", label: "A", content: "First" },
            { value: "b", label: "B", content: "Second", disabled: true },
            { value: "c", label: "C", content: "Third" },
          ]}
        />
      );
    }
    render(<Example />);
    await userEvent.tab();
    await userEvent.keyboard("{ArrowRight}");
    expect(
      screen.getByRole("tab", { name: "C" }).getAttribute("aria-selected"),
    ).toBe("true");
    expect(screen.getByRole("tabpanel").textContent).toBe("Third");
    expect(document.activeElement).toBe(screen.getByRole("tab", { name: "C" }));
  });
  it("prevents paging before the first page and reports next-page selection", async () => {
    const onChange = vi.fn();
    render(<Pagination page={1} totalPages={5} onPageChange={onChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Previous" }));
    expect(onChange).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(onChange).toHaveBeenCalledWith(2);
  });
  it("invokes only the selected enabled menu action and restores trigger focus", async () => {
    const first = vi.fn(),
      disabled = vi.fn(),
      last = vi.fn();
    render(
      <DropdownMenu
        label="Actions"
        items={[
          { id: "a", label: "A", onSelect: first },
          { id: "b", label: "B", disabled: true, onSelect: disabled },
          { id: "c", label: "C", onSelect: last },
        ]}
      />,
    );
    const trigger = screen.getByRole("button", { name: "Actions" });
    await userEvent.click(trigger);
    await userEvent.keyboard("{ArrowDown}{Enter}");
    expect(last).toHaveBeenCalledTimes(1);
    expect(first).not.toHaveBeenCalled();
    expect(disabled).not.toHaveBeenCalled();
    expect(screen.queryByRole("menu")).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });
  it("dismisses a popover on Escape and restores focus", async () => {
    render(
      <Popover label="Details">
        <p>Project detail</p>
      </Popover>,
    );
    const trigger = screen.getByRole("button", { name: "Details" });
    await userEvent.click(trigger);
    expect(screen.getByText("Project detail")).toBeTruthy();
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByText("Project detail")).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });
  it("dismisses a menu from its trigger on Escape without invoking an action", async () => {
    const select = vi.fn();
    render(
      <DropdownMenu
        label="Actions"
        items={[{ id: "edit", label: "Edit", onSelect: select }]}
      />,
    );
    const trigger = screen.getByRole("button", { name: "Actions" });
    await userEvent.click(trigger);
    trigger.focus();
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("menu")).toBeNull();
    expect(document.activeElement).toBe(trigger);
    expect(select).not.toHaveBeenCalled();
  });
  it("supports controlled popover visibility, placement and outside dismissal", async () => {
    const change = vi.fn();
    function Example() {
      const [open, setOpen] = useState(false);
      return (
        <>
          <Popover
            label="Preferences"
            triggerContent="Open preferences"
            open={open}
            onOpenChange={(next) => {
              change(next);
              setOpen(next);
            }}
            side="top"
            align="end"
          >
            <p>Preferences content</p>
          </Popover>
          <button type="button">Outside</button>
        </>
      );
    }
    render(<Example />);
    const trigger = screen.getByRole("button", { name: "Preferences" });
    await userEvent.click(trigger);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    const panel = screen
      .getByText("Preferences content")
      .closest("[data-side]");
    expect(panel?.getAttribute("data-side")).toBe("top");
    expect(panel?.getAttribute("data-align")).toBe("end");
    await userEvent.click(screen.getByRole("button", { name: "Outside" }));
    expect(screen.queryByText("Preferences content")).toBeNull();
    expect(change).toHaveBeenLastCalledWith(false);
  });

  it("provides a user-controlled toast dismissal", async () => {
    function Example() {
      const [open, setOpen] = useState(true);
      return <Toast open={open} onOpenChange={setOpen} title="Saved" />;
    }
    render(<Example />);
    await userEvent.click(
      screen.getByRole("button", { name: "Dismiss notification" }),
    );
    expect(screen.queryByText("Saved")).toBeNull();
  });
  it("falls back to initials after an avatar image fails", () => {
    render(<Avatar name="Alex Morgan" src="/missing-avatar.png" />);
    const avatar = screen.getByRole("img", { name: "Alex Morgan" });
    const image = avatar.querySelector("img");
    expect(image).not.toBeNull();
    if (image) fireEvent.error(image);
    expect(avatar.textContent).toBe("AM");
  });
});
