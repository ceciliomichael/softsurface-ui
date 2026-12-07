import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { CommandPalette, Dialog, type CommandItem } from "../src";
import { searchCommands } from "../src/components/command-palette/internal/commandSearch";
import { matchesCommandShortcut } from "../src/components/command-palette/internal/useCommandShortcut";
const proto = HTMLDialogElement.prototype;
const originalShow = Object.getOwnPropertyDescriptor(proto, "showModal");
const originalClose = Object.getOwnPropertyDescriptor(proto, "close");
beforeEach(() => {
  Object.defineProperty(proto, "showModal", {
    configurable: true,
    value: function (this: HTMLDialogElement) {
      this.open = true;
    },
  });
  Object.defineProperty(proto, "close", {
    configurable: true,
    value: function (this: HTMLDialogElement) {
      this.open = false;
      this.dispatchEvent(new Event("close"));
    },
  });
});
afterEach(() => {
  cleanup();
  if (originalShow) Object.defineProperty(proto, "showModal", originalShow);
  else Reflect.deleteProperty(proto, "showModal");
  if (originalClose) Object.defineProperty(proto, "close", originalClose);
  else Reflect.deleteProperty(proto, "close");
});
const commands = (): CommandItem[] => [
  {
    id: "preferences",
    label: "Preferences",
    keywords: ["settings"],
    onSelect: vi.fn(),
  },
  { id: "settings", label: "Settings", group: "Navigation", onSelect: vi.fn() },
  {
    id: "disabled",
    label: "Disabled settings",
    group: "Navigation",
    disabled: true,
    onSelect: vi.fn(),
  },
  {
    id: "create",
    label: "Create new project",
    group: "Actions",
    onSelect: vi.fn(),
  },
  {
    id: "theme",
    label: "Toggle theme",
    group: "Actions",
    keywords: ["dark", "light"],
    onSelect: vi.fn(),
  },
];
it("ranks exact labels before aliases and fuzzy matches, supports multiword search and highlights actual label characters", () => {
  const items = commands();
  const search = (query: string) => searchCommands(items, query, "fuzzy");
  expect(search("settings")[0].item.id).toBe("settings");
  expect(search("stngs")[0].item.id).toBe("settings");
  expect(search("stngs")[0].highlights).toEqual([0, 2, 5, 6, 7]);
  expect(search("new proj")[0].item.id).toBe("create");
  expect(search("dark")[0].item.id).toBe("theme");
  expect(search("absent")).toEqual([]);
  expect(searchCommands(items, "stngs", "substring")).toEqual([]);
  expect(
    searchCommands(items, "absent", "external").map((result) => result.item.id),
  ).toEqual(items.map((item) => item.id));
});
it("keeps keyboard focus on the combobox, navigates grouped options, skips disabled items, selects once and resets uncontrolled queries", async () => {
  const user = userEvent.setup(),
    items = commands();
  render(<CommandPalette defaultOpen shortcut="mod+k" items={items} />);
  const input = screen.getByRole("combobox");
  expect(input).toBe(document.activeElement);
  expect(
    document.getElementById(input.getAttribute("aria-activedescendant")!)
      ?.dataset.commandId,
  ).toBe("preferences");
  await user.keyboard("{ArrowDown}{ArrowDown}");
  expect(
    document.getElementById(input.getAttribute("aria-activedescendant")!)
      ?.dataset.commandId,
  ).toBe("create");
  await user.type(input, "stngs");
  expect(
    screen
      .getByRole("option", { name: "Settings" })
      .getAttribute("aria-selected"),
  ).toBe("true");
  expect(
    screen.getByRole("option", { name: "Settings" }).querySelector("mark"),
  ).toBeTruthy();
  await user.keyboard("{Enter}");
  expect(items[1].onSelect).toHaveBeenCalledTimes(1);
  expect(items[2].onSelect).not.toHaveBeenCalled();
  expect(screen.queryByRole("dialog")).toBeNull();
  fireEvent.keyDown(document, { key: "k", ctrlKey: true });
  expect(screen.getByRole("combobox")).toHaveProperty("value", "");
});
it("supports controlled visibility, external results, loading and keeping the palette open", async () => {
  const user = userEvent.setup(),
    items = commands(),
    change = vi.fn(),
    opening = vi.fn();
  const { rerender } = render(
    <CommandPalette
      open
      value="remote"
      onOpenChange={opening}
      onValueChange={change}
      items={items}
      filter="external"
      loading
    />,
  );
  const input = screen.getByRole("combobox");
  expect(screen.getByRole("status").textContent).toContain("Loading");
  expect(input.hasAttribute("aria-activedescendant")).toBe(false);
  await user.keyboard("{Enter}");
  expect(items[0].onSelect).not.toHaveBeenCalled();
  fireEvent.change(input, { target: { value: "new" } });
  expect(change).toHaveBeenCalledWith("new");
  expect(input).toHaveProperty("value", "remote");
  rerender(
    <CommandPalette
      open
      value="remote"
      onOpenChange={opening}
      items={items}
      filter="external"
      closeOnSelect={false}
    />,
  );
  await user.click(screen.getByRole("option", { name: "Create new project" }));
  expect(items[3].onSelect).toHaveBeenCalledTimes(1);
  expect(opening).not.toHaveBeenCalled();
  await user.click(screen.getByRole("option", { name: "Disabled settings" }));
  expect(items[2].onSelect).not.toHaveBeenCalled();
  rerender(
    <CommandPalette
      open
      value="remote"
      items={[]}
      filter="external"
      emptyContent="No remote results"
    />,
  );
  expect(screen.getByRole("status").textContent).toBe("No remote results");
  expect(input.hasAttribute("aria-activedescendant")).toBe(false);
});
it("honors explicit modifier combinations, skips handled and repeating shortcuts, and does not open over another modal", () => {
  const key = (init: KeyboardEventInit) =>
    new KeyboardEvent("keydown", { key: "k", ...init });
  expect(matchesCommandShortcut(key({ ctrlKey: true }), "mod+k")).toBe(true);
  expect(matchesCommandShortcut(key({ metaKey: true }), "mod+k")).toBe(true);
  expect(
    matchesCommandShortcut(key({ ctrlKey: true, shiftKey: true }), "mod+k"),
  ).toBe(false);
  expect(
    matchesCommandShortcut(
      key({ ctrlKey: true, shiftKey: true }),
      "ctrl+shift+k",
    ),
  ).toBe(true);
  const { rerender } = render(
    <>
      <Dialog title="Other modal" open />
      <CommandPalette items={commands()} shortcut="mod+k" />
    </>,
  );
  fireEvent.keyDown(document, { key: "k", ctrlKey: true });
  expect(screen.queryByRole("dialog", { name: "Command palette" })).toBeNull();
  rerender(
    <>
      <Dialog title="Other modal" open={false} />
      <CommandPalette items={commands()} shortcut="mod+k" />
    </>,
  );
  fireEvent.keyDown(document, { key: "k", ctrlKey: true, repeat: true });
  expect(screen.queryByRole("dialog", { name: "Command palette" })).toBeNull();
  const handled = new KeyboardEvent("keydown", {
    key: "k",
    ctrlKey: true,
    cancelable: true,
    bubbles: true,
  });
  handled.preventDefault();
  fireEvent(document, handled);
  expect(screen.queryByRole("dialog", { name: "Command palette" })).toBeNull();
  fireEvent.keyDown(document, { key: "k", metaKey: true });
  expect(screen.getByRole("dialog", { name: "Command palette" })).toBeTruthy();
});
