import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import { ColorPicker } from "../src";
import {
  formatColor,
  hsvToRgb,
  parseColor,
  rgbToHsv,
  toHex,
} from "../src/components/color-picker/colorMath";
afterEach(cleanup);

it("converts RGB, HSV and HSL including alpha without losing the selected channels", () => {
  expect(toHex(parseColor("#abc")!)).toBe("#AABBCC");
  expect(toHex(parseColor("rgba(255, 0, 0, 0.5)")!, true)).toBe("#FF000080");
  expect(toHex(parseColor("hsl(120, 100%, 50%)")!)).toBe("#00FF00");
  for (const hex of ["#000000", "#FFFFFF", "#527DAD", "#FF00CC", "#12AB34"]) {
    const rgb = parseColor(hex)!;
    expect(toHex(hsvToRgb(rgbToHsv(rgb)))).toBe(hex);
    expect(toHex(parseColor(formatColor(rgb, "rgb"))!)).toBe(hex);
  }
  expect(parseColor("rgb(300,0,0)")).toBeUndefined();
  expect(parseColor("url(x)")).toBeUndefined();
});
it("supports typed colors, validation, presets, opacity and native form reset", async () => {
  const user = userEvent.setup(),
    changed = vi.fn();
  render(
    <form aria-label="Colors">
      <ColorPicker
        name="accent"
        presentation="inline"
        showAlpha
        defaultValue="#112233"
        onValueChange={changed}
      />
      <button type="reset">Reset</button>
    </form>,
  );
  const form = screen.getByRole("form") as HTMLFormElement;
  const input = screen.getByRole("textbox", { name: "HEX color value" });
  fireEvent.change(input, { target: { value: "nope" } });
  fireEvent.blur(input);
  expect(input.getAttribute("aria-invalid")).toBe("true");
  expect(new FormData(form).get("accent")).toBe("#112233FF");
  fireEvent.change(input, { target: { value: "#AABBCC80" } });
  fireEvent.keyDown(input, { key: "Enter" });
  expect(new FormData(form).get("accent")).toBe("#AABBCC80");
  await user.click(screen.getByRole("button", { name: "Select #4F947BFF" }));
  expect(new FormData(form).get("accent")).toBe("#4F947BFF");
  fireEvent.change(screen.getByRole("slider", { name: "Opacity" }), {
    target: { value: "50" },
  });
  expect(new FormData(form).get("accent")).toBe("#4F947B80");
  changed.mockClear();
  await user.click(screen.getByRole("button", { name: "Reset" }));
  await waitFor(() =>
    expect(new FormData(form).get("accent")).toBe("#112233FF"),
  );
  expect(changed).not.toHaveBeenCalled();
});
it("keeps controlled values caller-owned and disables interaction and submission", async () => {
  const user = userEvent.setup(),
    changed = vi.fn();
  const { rerender } = render(
    <form aria-label="Colors">
      <ColorPicker
        value="#FF0000"
        presentation="inline"
        name="accent"
        onValueChange={changed}
      />
    </form>,
  );
  const form = screen.getByRole("form") as HTMLFormElement;
  await user.click(screen.getByRole("button", { name: "Select #4F947B" }));
  expect(changed).toHaveBeenCalledWith("#4F947B");
  expect(new FormData(form).get("accent")).toBe("#FF0000");
  rerender(
    <form aria-label="Colors">
      <ColorPicker
        value="#00FF00"
        presentation="inline"
        name="accent"
        disabled
        onValueChange={changed}
      />
    </form>,
  );
  expect(
    screen.getByRole("textbox", { name: "HEX color value" }),
  ).toHaveProperty("disabled", true);
  expect(new FormData(form).has("accent")).toBe(false);
});
it("opens and closes the anchored picker with Escape", async () => {
  const user = userEvent.setup();
  render(<ColorPicker label="Accent" />);
  const trigger = screen.getByRole("button", { name: "Accent: #527DAD" });
  await user.click(trigger);
  expect(screen.getByRole("group", { name: "Color controls" })).toBeTruthy();
  await user.keyboard("{Escape}");
  expect(screen.queryByRole("group", { name: "Color controls" })).toBeNull();
  expect(document.activeElement).toBe(trigger);
});
