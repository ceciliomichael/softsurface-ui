import { createRef } from "react";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Textarea } from "../src";

afterEach(cleanup);

function gutter(field: HTMLElement) {
  return field
    .closest("[data-line-numbered]")
    ?.querySelector("[data-line-number-gutter]");
}

it("keeps ordinary textarea native and renders numbered fields with native attributes", () => {
  const ref = createRef<HTMLTextAreaElement>();
  const change = vi.fn();
  const valueChange = vi.fn();
  const scroll = vi.fn();
  render(
    <form data-testid="form">
      <Textarea aria-label="Plain" defaultValue="Plain" />
      <Textarea
        aria-label="Source"
        id="source"
        name="source"
        ref={ref}
        className="caller-class"
        data-custom="yes"
        style={{ borderRadius: 17 }}
        lineNumbers
        defaultValue={"first\n\nthird\n"}
        onChange={change}
        onValueChange={valueChange}
        onScroll={scroll}
      />
    </form>,
  );
  const field = screen.getByRole("textbox", {
    name: "Source",
  }) as HTMLTextAreaElement;
  expect(
    gutter(screen.getByRole("textbox", { name: "Plain" })),
  ).toBeUndefined();
  expect(ref.current).toBe(field);
  expect(field.tagName).toBe("TEXTAREA");
  expect(field.id).toBe("source");
  expect(field.classList.contains("caller-class")).toBe(true);
  expect(field.dataset.custom).toBe("yes");
  expect(field.style.borderRadius).toBe("17px");
  expect(field.getAttribute("wrap")).toBe("off");
  expect(field.hasAttribute("lineNumbers")).toBe(false);
  expect(gutter(field)?.getAttribute("aria-hidden")).toBe("true");
  expect(gutter(field)?.textContent).toBe("1\n2\n3\n4");
  expect(
    new FormData(screen.getByTestId("form") as HTMLFormElement).get("source"),
  ).toBe("first\n\nthird\n");
  fireEvent.change(field, { target: { value: "edited\nsecond" } });
  expect(gutter(field)?.textContent).toBe("1\n2");
  expect(change).toHaveBeenCalledTimes(1);
  expect(valueChange).toHaveBeenCalledWith("edited\nsecond");
  field.scrollTop = 32;
  fireEvent.scroll(field);
  expect(
    (gutter(field)?.firstElementChild as HTMLElement).style.transform,
  ).toBe("translateY(-32px)");
  expect(scroll).toHaveBeenCalledTimes(1);
});

it("updates controlled numbers, preserves native form reset and supports disabled/read-only", async () => {
  const changed = vi.fn();
  const { rerender } = render(
    <Textarea
      lineNumbers
      aria-label="Controlled"
      value={"a\nb"}
      onValueChange={changed}
    />,
  );
  const field = screen.getByRole("textbox", { name: "Controlled" });
  expect(gutter(field)?.textContent).toBe("1\n2");
  rerender(
    <Textarea
      lineNumbers
      aria-label="Controlled"
      value={"a\r\nb\nc\n"}
      onValueChange={changed}
      readOnly
    />,
  );
  expect(gutter(field)?.textContent).toBe("1\n2\n3\n4");
  expect((field as HTMLTextAreaElement).readOnly).toBe(true);
  rerender(
    <Textarea
      lineNumbers
      aria-label="Controlled"
      value=""
      onValueChange={changed}
      disabled
    />,
  );
  expect(gutter(field)?.textContent).toBe("1");
  expect((field as HTMLTextAreaElement).disabled).toBe(true);
  expect(changed).not.toHaveBeenCalled();
  cleanup();

  render(
    <>
      <form id="external-form" data-testid="reset-form">
        <button type="reset">Reset</button>
      </form>
      <Textarea
        form="external-form"
        aria-label="Uncontrolled"
        name="text"
        lineNumbers
        defaultValue={"original\nsecond"}
        onValueChange={changed}
      />
    </>,
  );
  const resetField = screen.getByRole("textbox", {
    name: "Uncontrolled",
  }) as HTMLTextAreaElement;
  fireEvent.change(resetField, { target: { value: "new" } });
  expect(gutter(resetField)?.textContent).toBe("1");
  (screen.getByTestId("reset-form") as HTMLFormElement).reset();
  await waitFor(() => expect(gutter(resetField)?.textContent).toBe("1\n2"));
  expect(resetField.value).toBe("original\nsecond");
  expect(changed).toHaveBeenCalledTimes(1);
});
