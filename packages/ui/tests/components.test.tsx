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
    render(<Switch label="Notifications" checked={false} onChange={change} />);
    await userEvent.click(screen.getByRole("switch"));
    expect(change).toHaveBeenCalledWith(true);
  });
  it("selects enabled options using the keyboard", async () => {
    const change = vi.fn();
    render(
      <Dropdown
        label="Environment"
        value="a"
        onChange={change}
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
        onChange={change}
        options={[{ value: "a", label: "A" }]}
      />,
    );
    await userEvent.click(screen.getByRole("button", { name: "Environment" }));
    await userEvent.keyboard("{Escape}");
    expect(change).not.toHaveBeenCalled();
    expect(screen.queryByRole("listbox")).toBeNull();
  });
});
