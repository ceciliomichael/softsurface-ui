import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Stepper, type StepperItem } from "../src";

afterEach(cleanup);

const items: StepperItem[] = [
  { value: "account", label: "Account", description: "Create your account" },
  { value: "blocked", label: "Unavailable", disabled: true },
  { value: "details", label: "Details", description: "Complete your profile" },
  { value: "review", label: "Review" },
];

function state(element: HTMLElement) {
  return element.closest("li")?.getAttribute("data-state");
}

describe("Stepper", () => {
  it("renders ordered informational steps with inferred completion and no buttons", () => {
    render(<Stepper label="Setup" items={items} defaultValue="details" />);
    const group = screen.getByRole("group", { name: "Setup" });
    const list = within(group).getByRole("list");
    const steps = within(list).getAllByRole("listitem");
    expect(list.tagName).toBe("OL");
    expect(steps.map(state)).toEqual([
      "completed",
      "disabled",
      "active",
      "pending",
    ]);
    expect(steps[0].querySelector("svg")).not.toBeNull();
    expect(steps[1].getAttribute("aria-disabled")).toBe("true");
    expect(steps[2].getAttribute("aria-current")).toBe("step");
    expect(steps[2].textContent).toContain("3");
    expect(steps[3].textContent).toContain("4");
    expect(within(group).queryByRole("button")).toBeNull();
    expect(group.getAttribute("data-connectors")).toBe("true");
  });

  it("selects enabled steps in uncontrolled mode without submitting a form", async () => {
    const user = userEvent.setup();
    const changed = vi.fn();
    const submitted = vi.fn((event: React.FormEvent) => event.preventDefault());
    render(
      <form onSubmit={submitted}>
        <Stepper items={items} clickable onValueChange={changed} />
      </form>,
    );
    const account = screen.getByRole("button", {
      name: "Account",
      description: "Create your account Step 1. Current step",
    });
    const blocked = screen.getByRole("button", { name: "Unavailable" });
    const details = screen.getByRole("button", { name: "Details" });
    expect(account.getAttribute("aria-current")).toBe("step");
    await user.click(blocked);
    expect(changed).not.toHaveBeenCalled();
    await user.click(details);
    expect(changed).toHaveBeenCalledExactlyOnceWith("details");
    expect(details.getAttribute("aria-current")).toBe("step");
    expect(state(account)).toBe("completed");
    expect(state(blocked)).toBe("disabled");
    expect(submitted).not.toHaveBeenCalled();
    await user.click(details);
    expect(changed).toHaveBeenCalledTimes(1);
  });

  it("keeps controlled selection caller-owned and respects explicit completion", async () => {
    const user = userEvent.setup();
    const changed = vi.fn();
    const steps = items.map((item) =>
      item.value === "account"
        ? { ...item, completed: false }
        : item.value === "review"
          ? { ...item, completed: true }
          : item,
    );
    const { rerender } = render(
      <Stepper
        items={steps}
        value="details"
        clickable
        onValueChange={changed}
      />,
    );
    const account = screen.getByRole("button", { name: "Account" });
    const review = screen.getByRole("button", { name: "Review" });
    expect(state(account)).toBe("pending");
    expect(state(review)).toBe("completed");
    await user.click(review);
    expect(changed).toHaveBeenCalledExactlyOnceWith("review");
    expect(state(review)).toBe("completed");
    rerender(
      <Stepper
        items={steps}
        value="review"
        clickable
        onValueChange={changed}
      />,
    );
    expect(state(review)).toBe("active");
    expect(review.getAttribute("aria-current")).toBe("step");
    expect(review.querySelector("svg")).toBeNull();
  });

  it("moves focus with orientation keys, skips disabled steps, and activates on Enter or Space", async () => {
    const user = userEvent.setup();
    const changed = vi.fn();
    render(
      <Stepper
        items={items}
        orientation="vertical"
        clickable
        onValueChange={changed}
      />,
    );
    const account = screen.getByRole("button", { name: "Account" });
    const details = screen.getByRole("button", { name: "Details" });
    const review = screen.getByRole("button", { name: "Review" });
    await user.tab();
    expect(document.activeElement).toBe(account);
    await user.keyboard("{ArrowDown}");
    expect(document.activeElement).toBe(details);
    expect(account.getAttribute("aria-current")).toBe("step");
    expect(changed).not.toHaveBeenCalled();
    await user.keyboard("{Enter}");
    expect(details.getAttribute("aria-current")).toBe("step");
    await user.keyboard("{End}");
    expect(document.activeElement).toBe(review);
    await user.keyboard(" ");
    expect(review.getAttribute("aria-current")).toBe("step");
    await user.keyboard("{Home}");
    expect(document.activeElement).toBe(account);
    expect(changed.mock.calls).toEqual([["details"], ["review"]]);
  });

  it("allows custom decorative indicators without losing accessible step status", () => {
    const steps: StepperItem[] = [
      {
        value: "a",
        label: "Account",
        icon: <svg data-testid="account-icon" />,
      },
      { value: "b", label: "Details", completed: true },
    ];
    const { rerender } = render(
      <Stepper
        items={steps}
        clickable
        completedIcon={<span data-testid="completion">Done</span>}
      />,
    );
    expect(
      screen
        .getByTestId("account-icon")
        .parentElement?.getAttribute("aria-hidden"),
    ).toBe("true");
    expect(
      screen
        .getByTestId("completion")
        .parentElement?.getAttribute("aria-hidden"),
    ).toBe("true");
    rerender(
      <Stepper
        variant="card"
        items={steps}
        clickable
        renderIndicator={({ number, state }) => (
          <span data-testid={state}>{number}</span>
        )}
      />,
    );
    expect(screen.getByTestId("active").textContent).toBe("1");
    expect(screen.getByTestId("completed").textContent).toBe("2");
    expect(
      screen.getByRole("button", {
        name: "Details",
        description: "Step 2. Completed",
      }),
    ).toBeTruthy();
    expect(
      screen
        .getByRole("group", { name: "Steps" })
        .getAttribute("data-connectors"),
    ).toBe("false");
  });

  it("handles empty or entirely disabled workflows without an active step", () => {
    const { rerender } = render(<Stepper items={[]} clickable />);
    expect(screen.queryByRole("button")).toBeNull();
    rerender(
      <Stepper
        items={items.map((item) => ({ ...item, disabled: true }))}
        clickable
      />,
    );
    expect(
      screen
        .getAllByRole("button")
        .every(
          (button) =>
            (button as HTMLButtonElement).disabled &&
            !button.hasAttribute("aria-current"),
        ),
    ).toBe(true);
  });
});
