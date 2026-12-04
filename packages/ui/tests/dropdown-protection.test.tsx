import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import { Dropdown } from "../src";

afterEach(cleanup);
const options = [
  { value: "a", label: "Alpha" },
  { value: "b", label: "Beta" },
  { value: "c", label: "Disabled", disabled: true },
];
it("cancels implicit label activation after pointer selection and restores trigger focus", async () => {
  const user = userEvent.setup();
  const onValueChange = vi.fn();
  const onOpenChange = vi.fn();
  const onClick = vi.fn();
  render(
    <label>
      Environment
      <Dropdown
        label="Environment"
        variant="outline"
        defaultValue="a"
        options={options}
        onValueChange={onValueChange}
        onOpenChange={onOpenChange}
        onClick={onClick}
      />
    </label>,
  );
  const trigger = screen.getByRole("button", { name: "Environment" });
  await user.click(trigger);
  await user.click(screen.getByRole("option", { name: "Beta" }));
  expect(onValueChange).toHaveBeenCalledExactlyOnceWith("b");
  expect(onOpenChange.mock.calls).toEqual([[true], [false]]);
  expect(onClick).toHaveBeenCalledTimes(1);
  expect(screen.queryByRole("listbox")).toBeNull();
  expect(trigger.textContent).toContain("Beta");
  expect(document.activeElement).toBe(trigger);
  await user.keyboard("{ArrowDown}{ArrowUp}{Enter}");
  expect(onValueChange.mock.calls).toEqual([["b"], ["a"]]);
  expect(screen.queryByRole("listbox")).toBeNull();
  expect(document.activeElement).toBe(trigger);
});
it("does not activate the trigger for disabled options", async () => {
  const user = userEvent.setup();
  const onValueChange = vi.fn();
  const onClick = vi.fn();
  render(
    <label>
      Choice
      <Dropdown
        label="Choice"
        options={options}
        onValueChange={onValueChange}
        onClick={onClick}
      />
    </label>,
  );
  const trigger = screen.getByRole("button", { name: "Choice" });
  await user.click(trigger);
  await user.click(screen.getByRole("option", { name: "Disabled" }));
  expect(onValueChange).not.toHaveBeenCalled();
  expect(onClick).toHaveBeenCalledTimes(1);
  expect(trigger.getAttribute("aria-expanded")).toBe("true");
});
