import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button, Dropdown, Switch } from "../src";
afterEach(cleanup);
describe("interactive controls", () => {
  it("does not submit forms by default and respects disabled state", async () => {
    const click = vi.fn();
    render(
      <Button disabled onClick={click}>
        Save
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Save" });
    expect(button.getAttribute("type")).toBe("button");
    await userEvent.click(button);
    expect(click).not.toHaveBeenCalled();
  });
  it("reports controlled switch changes", async () => {
    const change = vi.fn();
    render(
      <Switch label="Notifications" checked={false} onCheckedChange={change} />,
    );
    await userEvent.click(screen.getByRole("switch"));
    expect(change).toHaveBeenCalledWith(true);
  });
  it("toggles the switch by keyboard and keeps disabled switches inert", async () => {
    const change = vi.fn();
    render(
      <>
        <Switch label="Enabled" checked={true} onCheckedChange={change} />
        <Switch
          label="Unavailable"
          checked={false}
          disabled
          onCheckedChange={change}
        />
      </>,
    );
    const enabled = screen.getByRole("switch", { name: "Enabled" });
    expect(enabled.getAttribute("aria-checked")).toBe("true");
    await userEvent.tab();
    expect(document.activeElement).toBe(enabled);
    await userEvent.keyboard(" ");
    expect(change).toHaveBeenCalledWith(false);
    await userEvent.click(screen.getByRole("switch", { name: "Unavailable" }));
    expect(change).toHaveBeenCalledTimes(1);
  });
  it("selects enabled options using the keyboard", async () => {
    const change = vi.fn();
    render(
      <Dropdown
        label="Environment"
        value="a"
        onValueChange={change}
        options={[
          { value: "a", label: "A" },
          { value: "b", label: "B", disabled: true },
          { value: "c", label: "C" },
        ]}
      />,
    );
    await userEvent.click(screen.getByRole("button", { name: "Environment" }));
    await userEvent.keyboard("{ArrowDown}{Enter}");
    expect(change).toHaveBeenCalledWith("c");
    expect(screen.queryByRole("listbox")).toBeNull();
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Environment" }),
    );
  });
  it("dismisses without changing selection on Escape", async () => {
    const change = vi.fn();
    render(
      <Dropdown
        label="Environment"
        value="a"
        onValueChange={change}
        options={[{ value: "a", label: "A" }]}
      />,
    );
    await userEvent.click(screen.getByRole("button", { name: "Environment" }));
    await userEvent.keyboard("{Escape}");
    expect(change).not.toHaveBeenCalled();
    expect(screen.queryByRole("listbox")).toBeNull();
    const trigger = screen.getByRole("button", { name: "Environment" });
    await userEvent.click(trigger);
    trigger.focus();
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("listbox")).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });
});
