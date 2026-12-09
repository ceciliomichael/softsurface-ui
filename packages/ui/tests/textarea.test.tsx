import { createRef } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Textarea } from "../src";

afterEach(cleanup);
it("keeps textarea a native form control with caller attributes and events", () => {
  const ref = createRef<HTMLTextAreaElement>();
  const changed = vi.fn(),
    valueChanged = vi.fn(),
    scroll = vi.fn();
  render(
    <form data-testid="form">
      <Textarea
        aria-label="Notes"
        name="notes"
        id="notes"
        ref={ref}
        className="caller-class"
        data-custom="yes"
        style={{ borderRadius: 17 }}
        defaultValue={"first\nsecond"}
        onChange={changed}
        onValueChange={valueChanged}
        onScroll={scroll}
      />
    </form>,
  );
  const field = screen.getByRole("textbox", {
    name: "Notes",
  }) as HTMLTextAreaElement;
  expect(ref.current).toBe(field);
  expect(field.tagName).toBe("TEXTAREA");
  expect(field.id).toBe("notes");
  expect(field.classList.contains("caller-class")).toBe(true);
  expect(field.dataset.custom).toBe("yes");
  expect(field.style.borderRadius).toBe("17px");
  expect(field.closest("[data-line-numbered]")).toBeNull();
  const form = screen.getByTestId("form") as HTMLFormElement;
  expect(new FormData(form).get("notes")).toBe("first\nsecond");
  fireEvent.change(field, { target: { value: "edited" } });
  expect(changed).toHaveBeenCalledOnce();
  expect(valueChanged).toHaveBeenCalledWith("edited");
  fireEvent.scroll(field);
  expect(scroll).toHaveBeenCalledOnce();
  form.reset();
  expect(field.value).toBe("first\nsecond");
});
it("preserves controlled value, read-only and disabled attributes", () => {
  const changed = vi.fn();
  const { rerender } = render(
    <Textarea aria-label="Notes" value="original" onValueChange={changed} />,
  );
  const field = screen.getByRole("textbox", {
    name: "Notes",
  }) as HTMLTextAreaElement;
  rerender(
    <Textarea
      aria-label="Notes"
      value="changed"
      readOnly
      onValueChange={changed}
    />,
  );
  expect(field.value).toBe("changed");
  expect(field.readOnly).toBe(true);
  rerender(
    <Textarea aria-label="Notes" value="" disabled onValueChange={changed} />,
  );
  expect(field.disabled).toBe(true);
  expect(changed).not.toHaveBeenCalled();
});
