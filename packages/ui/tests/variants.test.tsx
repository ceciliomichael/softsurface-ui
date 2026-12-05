import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import {
  Tabs,
  Checkbox,
  RadioGroup,
  Questionnaire,
  RangeSlider,
  Calendar,
  DateRangePicker,
  DateTimePicker,
  DropdownMenu,
  Breadcrumb,
  type MenuLinkProps,
  Button,
  Input,
  Card,
  Badge,
  Table,
  ToggleGroup,
} from "../src";

afterEach(cleanup);
it("keeps Card background independent from its variant and preserves native styles", () => {
  const { rerender } = render(
    <Card
      variant="recessed"
      data-testid="background-card"
      style={{ padding: 12 }}
    />,
  );
  const card = screen.getByTestId("background-card");
  expect(card.hasAttribute("data-background")).toBe(false);
  expect(card.dataset.variant).toBe("recessed");
  rerender(
    <Card
      variant="outline"
      background="secondary"
      data-testid="background-card"
      style={{ padding: 12 }}
    />,
  );
  expect(card.dataset.variant).toBe("outline");
  expect(card.dataset.background).toBe("secondary");
  expect(card.hasAttribute("background")).toBe(false);
  expect(card.style.padding).toBe("12px");
  rerender(
    <Card
      variant="outline"
      background="#f0f0f0"
      data-testid="background-card"
    />,
  );
  expect(card.dataset.background).toBe("custom");
  expect(card.style.backgroundColor).toBe("rgb(240, 240, 240)");
  rerender(
    <Card
      variant="outline"
      background="transparent"
      data-testid="background-card"
    />,
  );
  expect(card.dataset.background).toBe("transparent");
  expect(card.style.backgroundColor).toBe("");
  rerender(
    <Card variant="flat" background="default" data-testid="background-card" />,
  );
  expect(card.dataset.background).toBe("default");
  expect(card.dataset.variant).toBe("flat");
});
it("keeps collapsed breadcrumb links navigable and preserves the current page", async () => {
  const user = userEvent.setup();
  const renderLink = vi.fn((props: MenuLinkProps) => (
    <a {...props} data-router-link="true" />
  ));
  const { rerender } = render(
    <Breadcrumb
      variant="soft"
      underline="none"
      size="sm"
      separatorStyle="none"
      maxItems={3}
      collapseMode="dropdown"
      items={[
        {
          label: "Home",
          href: "#home",
          icon: <svg data-testid="crumb-icon" />,
        },
        { label: "Projects", href: "#projects", renderLink },
        { label: "Group" },
        { label: "Settings", href: "#settings" },
      ]}
    />,
  );
  const nav = screen.getByRole("navigation", { name: "Breadcrumb" });
  expect(nav.dataset.variant).toBe("soft");
  expect(nav.dataset.underline).toBe("none");
  expect(nav.dataset.size).toBe("sm");
  expect(within(nav).getAllByRole("listitem")).toHaveLength(3);
  expect(
    screen
      .getByText("Settings")
      .closest("[aria-current]")
      ?.getAttribute("aria-current"),
  ).toBe("page");
  expect(screen.queryByRole("link", { name: "Settings" })).toBeNull();
  expect(
    screen.getByTestId("crumb-icon").parentElement?.getAttribute("aria-hidden"),
  ).toBe("true");
  const trigger = screen.getByRole("button", {
    name: "Show intermediate pages",
  });
  await user.click(trigger);
  const link = screen.getByRole("menuitem", { name: "Projects" });
  expect(link.tagName).toBe("A");
  expect(link.getAttribute("href")).toBe("#projects");
  expect(link.getAttribute("data-router-link")).toBe("true");
  expect(document.activeElement).toBe(link);
  await user.keyboard("{ArrowDown}");
  expect(document.activeElement).toBe(link);
  expect(
    (screen.getByRole("menuitem", { name: "Group" }) as HTMLButtonElement)
      .disabled,
  ).toBe(true);
  await user.keyboard("{Escape}");
  expect(screen.queryByRole("menu")).toBeNull();
  expect(document.activeElement).toBe(trigger);
  await user.click(trigger);
  await user.keyboard("{Enter}");
  expect(screen.queryByRole("menu")).toBeNull();
  rerender(
    <Breadcrumb
      underline="always"
      separatorStyle="none"
      separator="|"
      items={[
        { label: "Home", href: "#home", renderLink },
        { label: "Settings" },
      ]}
    />,
  );
  expect(
    screen.getByRole("link", { name: "Home" }).getAttribute("data-router-link"),
  ).toBe("true");
  expect(screen.getByText("|").getAttribute("aria-hidden")).toBe("true");
});
it("combines tab appearance and icon positions with vertical keyboard navigation", async () => {
  const user = userEvent.setup();
  const change = vi.fn();
  render(
    <Tabs
      label="Views"
      variant="line"
      selectedStyle="ghost"
      indicator="end"
      iconPosition="top"
      orientation="vertical"
      size="lg"
      fullWidth
      onValueChange={change}
      items={[
        {
          value: "a",
          label: "Alpha",
          icon: <svg data-testid="tab-icon" />,
          content: "Alpha panel",
        },
        { value: "b", label: "Beta", disabled: true, content: "Beta panel" },
        { value: "c", label: "Gamma", content: "Gamma panel" },
      ]}
    />,
  );
  const list = screen.getByRole("tablist", { name: "Views" });
  expect(list.getAttribute("aria-orientation")).toBe("vertical");
  expect(list.dataset.variant).toBe("line");
  expect(list.dataset.selectedStyle).toBe("ghost");
  expect(list.dataset.indicator).toBe("end");
  expect(list.dataset.iconPosition).toBe("top");
  expect(list.dataset.size).toBe("lg");
  expect(list.dataset.fullWidth).toBe("true");
  expect(
    screen.getByTestId("tab-icon").parentElement?.getAttribute("aria-hidden"),
  ).toBe("true");
  await user.click(screen.getByRole("tab", { name: "Alpha" }));
  await user.keyboard("{ArrowDown}");
  expect(change).toHaveBeenCalledExactlyOnceWith("c");
  expect(screen.getByRole("tabpanel").textContent).toBe("Gamma panel");
  expect(document.activeElement).toBe(
    screen.getByRole("tab", { name: "Gamma" }),
  );
  await user.keyboard("{Home}");
  expect(screen.getByRole("tabpanel").textContent).toBe("Alpha panel");
});
it("preserves native field semantics and card selection", async () => {
  const user = userEvent.setup();
  const changed = vi.fn();
  render(
    <form aria-label="Preferences">
      <Input
        name="search"
        aria-label="Search"
        variant="ghost"
        defaultValue="Atlas"
      />
      <Checkbox
        name="subscribe"
        label="Subscribe"
        variant="card"
        onCheckedChange={changed}
      />
      <RadioGroup
        label="Plan"
        name="plan"
        variant="card"
        options={[
          { value: "a", label: "Personal", description: "Individuals" },
          { value: "b", label: "Team" },
        ]}
      />
      <Questionnaire
        questions={[
          {
            id: "q",
            label: "Channels",
            type: "multiple",
            variant: "card",
            options: [{ value: "email", label: "Email" }],
          },
        ]}
      />
    </form>,
  );
  await user.click(screen.getByText("Subscribe"));
  expect(changed).toHaveBeenCalledExactlyOnceWith(true);
  await user.click(screen.getByText("Individuals"));
  expect(
    (
      screen.getByRole("radio", {
        name: "Personal Individuals",
      }) as HTMLInputElement
    ).checked,
  ).toBe(true);
  await user.click(screen.getByText("Email"));
  expect(
    (screen.getByRole("checkbox", { name: "Email" }) as HTMLInputElement)
      .checked,
  ).toBe(true);
  expect(
    Object.fromEntries(
      new FormData(screen.getByRole("form") as HTMLFormElement),
    ),
  ).toEqual({ search: "Atlas", subscribe: "on", plan: "a" });
});
it("updates both bounded range thumbs, submits native values, and resets", async () => {
  const user = userEvent.setup();
  const change = vi.fn();
  render(
    <form aria-label="Budget">
      <RangeSlider
        label="Budget"
        name="budget"
        min={0}
        max={100}
        step={5}
        defaultValue={[20, 80]}
        onValueChange={change}
      />
      <Button type="reset">Reset</Button>
    </form>,
  );
  const lower = screen.getByRole("slider", {
    name: "Budget Minimum",
  }) as HTMLInputElement;
  const upper = screen.getByRole("slider", {
    name: "Budget Maximum",
  }) as HTMLInputElement;
  fireEvent.change(lower, { target: { value: "40" } });
  expect(change).toHaveBeenLastCalledWith([40, 80]);
  fireEvent.change(upper, { target: { value: "15" } });
  expect(change).toHaveBeenLastCalledWith([40, 40]);
  expect(upper.value).toBe("40");
  expect(
    Object.fromEntries(
      new FormData(screen.getByRole("form") as HTMLFormElement),
    ),
  ).toEqual({ budgetMin: "40", budgetMax: "40" });
  await user.click(screen.getByRole("button", { name: "Reset" }));
  await waitFor(() => expect([lower.value, upper.value]).toEqual(["20", "80"]));
  expect(change).toHaveBeenCalledTimes(2);
});
it("navigates a multi-month calendar without duplicate dates and selects a cross-month range", async () => {
  const user = userEvent.setup();
  const change = vi.fn();
  render(
    <Calendar
      mode="range"
      locale="en-US"
      defaultMonth="2026-12-01"
      numberOfMonths={2}
      navigation="dropdown"
      onValueChange={change}
    />,
  );
  expect(screen.getAllByRole("grid")).toHaveLength(2);
  const first = screen.getByRole("button", {
    name: "Thursday, December 31, 2026",
  });
  await user.click(first);
  await user.keyboard("{ArrowRight}{Enter}");
  expect(change.mock.calls).toEqual([
    [{ start: "2026-12-31", end: null }],
    [{ start: "2026-12-31", end: "2027-01-01" }],
  ]);
  expect(screen.getByRole("grid", { name: "January 2027" })).toBeTruthy();
  await user.click(screen.getByRole("button", { name: "Year" }));
  await user.click(screen.getByRole("option", { name: "2028" }));
  expect(screen.getByRole("grid", { name: "December 2028" })).toBeTruthy();
});
it("opens dual calendars and applies a date/time draft", async () => {
  const user = userEvent.setup();
  const range = vi.fn(),
    time = vi.fn();
  render(
    <>
      <DateRangePicker
        label="Travel"
        locale="en-US"
        defaultValue={{ start: "2026-12-01", end: null }}
        numberOfMonths={2}
        onValueChange={range}
      />
      <DateTimePicker
        label="Schedule"
        defaultValue="2026-12-04T09:00"
        locale="en-US"
        onValueChange={time}
      />
    </>,
  );
  await user.click(screen.getByRole("button", { name: /Travel:/ }));
  expect(screen.getAllByRole("grid")).toHaveLength(2);
  await user.click(
    screen.getByRole("button", { name: "Friday, January 1, 2027" }),
  );
  expect(range).toHaveBeenCalledWith({
    start: "2026-12-01",
    end: "2027-01-01",
  });
  await user.click(screen.getByRole("button", { name: /Schedule:/ }));
  await user.click(screen.getByRole("button", { name: "Time hours" }));
  await user.click(screen.getByRole("option", { name: "10" }));
  expect(time).not.toHaveBeenCalled();
  await user.click(screen.getByRole("button", { name: "Apply" }));
  expect(time).toHaveBeenCalledExactlyOnceWith("2026-12-04T10:00");
});
it("skips menu separators during keyboard selection and preserves variant state", async () => {
  const user = userEvent.setup();
  const action = vi.fn();
  render(
    <>
      <DropdownMenu
        label="Actions"
        items={[
          { id: "a", label: "Edit", group: "Manage", onSelect: () => {} },
          {
            id: "b",
            label: "Delete",
            group: "Danger",
            separatorBefore: true,
            onSelect: action,
          },
        ]}
      />
      <ToggleGroup
        label="Format"
        type="multiple"
        variant="solid"
        items={[{ value: "bold", label: "Bold" }]}
      />
    </>,
  );
  await user.click(screen.getByRole("button", { name: "Actions" }));
  expect(screen.getByRole("separator")).toBeTruthy();
  await user.keyboard("{ArrowDown}{Enter}");
  expect(action).toHaveBeenCalledTimes(1);
  const toggle = screen.getByRole("button", { name: "Bold" });
  await user.click(toggle);
  expect(toggle.getAttribute("aria-pressed")).toBe("true");
  expect(toggle.dataset.toggleVariant).toBe("solid");
});
it("preserves surface variants and actual table semantics", () => {
  render(
    <Card variant="recessed" data-testid="card">
      <Badge variant="outline" tone="success" leadingIcon={<svg />}>
        Active
      </Badge>
      <Table
        variant="striped"
        density="compact"
        cellAlign="end"
        columns={["Service"]}
      >
        <tr>
          <td>Gateway</td>
        </tr>
      </Table>
    </Card>,
  );
  expect(screen.getByTestId("card").dataset.variant).toBe("recessed");
  const table = screen.getByRole("table");
  expect(table.dataset.density).toBe("compact");
  expect(table.dataset.align).toBe("end");
  expect(
    within(table).getByRole("columnheader", { name: "Service" }),
  ).toBeTruthy();
});
