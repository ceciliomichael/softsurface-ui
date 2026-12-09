import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import { useState } from "react";
import { FindReplace } from "../src";
import {
  searchText,
  replaceMatches,
  defaultFindOptions,
} from "../src/components/find-replace/searchText";
afterEach(cleanup);
it("uses distinct SVG editor glyphs and allows caller-supplied icons", () => {
  render(
    <FindReplace
      defaultText="project"
      defaultQuery="project"
      defaultReplaceOpen
      icons={{ next: <svg data-testid="custom-next" /> }}
    />,
  );
  const glyph = (name: string) =>
    screen.getByRole("button", { name }).querySelector("svg");
  const replace = glyph("Replace current match");
  const all = glyph("Replace all matches");
  const preserve = glyph("Preserve case");
  for (const svg of [replace, all, preserve]) {
    expect(svg?.getAttribute("viewBox")).toBe("0 0 16 16");
    expect(svg?.getAttribute("fill")).toBe("currentColor");
    expect(svg?.getAttribute("aria-hidden")).toBe("true");
  }
  expect(replace?.innerHTML).not.toEqual(all?.innerHTML);
  expect(all?.innerHTML).not.toEqual(preserve?.innerHTML);
  expect(screen.getByTestId("custom-next")).toBeTruthy();
});
it("finds literal text, case-sensitive matches, and unicode whole words", () => {
  const text = "project Project PROJECT projects préproject project.";
  expect(searchText(text, "project", defaultFindOptions).matches).toHaveLength(
    6,
  );
  expect(
    searchText(text, "project", { ...defaultFindOptions, wholeWord: true })
      .matches,
  ).toHaveLength(4);
  expect(
    searchText(text, "project", {
      ...defaultFindOptions,
      wholeWord: true,
      matchCase: true,
    }).matches,
  ).toHaveLength(2);
  expect(
    searchText("a.* aX", "a.*", defaultFindOptions).matches.map((m) => m.text),
  ).toEqual(["a.*"]);
  expect(searchText("abc", "", defaultFindOptions).matches).toEqual([]);
});
it("handles invalid and zero-width regex, captures, and literal replacement dollars", () => {
  const regex = { ...defaultFindOptions, regex: true };
  expect(searchText("abc", "[", regex).error).toBeTruthy();
  const text = "one: 12 two: 34";
  const matches = searchText(text, "(?<key>\\w+): (\\d+)", regex).matches;
  expect(replaceMatches(text, matches, "$2=$<key>", regex)).toBe(
    "12=one 34=two",
  );
  const zero = searchText("aaa", "(?=a)", regex).matches;
  expect(zero.map((m) => m.start)).toEqual([0, 1, 2]);
  expect(replaceMatches("aaa", zero, "x", regex)).toBe("xaxaxa");
  expect(
    replaceMatches(
      "abc",
      searchText("abc", "b", defaultFindOptions).matches,
      "$&",
      defaultFindOptions,
    ),
  ).toBe("a$&c");
});
it("preserves upper, lower and title case without altering mixed case", () => {
  const options = { ...defaultFindOptions, preserveCase: true };
  const text = "project Project PROJECT pRoJeCt";
  expect(
    replaceMatches(
      text,
      searchText(text, "project", options).matches,
      "WORKspace",
      options,
    ),
  ).toBe("workspace Workspace WORKSPACE WORKspace");
});
it("navigates with wrapping and edits controlled source without stealing focus", async () => {
  const user = userEvent.setup();
  const match = vi.fn(),
    close = vi.fn();
  function Fixture() {
    const [text, setText] = useState("project Project PROJECT");
    return (
      <>
        <FindReplace
          text={text}
          onTextChange={setText}
          defaultQuery="project"
          defaultReplacement="workspace"
          defaultReplaceOpen
          onMatchChange={match}
          onClose={close}
        />
        <div data-testid="text">{text}</div>
      </>
    );
  }
  render(<Fixture />);
  const find = screen.getByRole("textbox", { name: "Find" });
  expect(screen.getByRole("status").textContent).toBe("1 of 3");
  await user.click(find);
  await user.keyboard("{Shift>}{Enter}{/Shift}");
  expect(screen.getByRole("status").textContent).toBe("3 of 3");
  expect(match).toHaveBeenLastCalledWith(
    expect.objectContaining({ text: "PROJECT", start: 16, end: 23 }),
    2,
  );
  await user.keyboard("{Enter}");
  expect(screen.getByRole("status").textContent).toBe("1 of 3");
  await user.click(screen.getByRole("button", { name: "Preserve case" }));
  await user.click(
    screen.getByRole("button", { name: "Replace current match" }),
  );
  expect(screen.getByTestId("text").textContent).toBe(
    "workspace Project PROJECT",
  );
  await user.click(screen.getByRole("button", { name: "Replace all matches" }));
  expect(screen.getByTestId("text").textContent).toBe(
    "workspace Workspace WORKSPACE",
  );
  expect(screen.getByRole("status").textContent).toBe("No results");
  await user.click(find);
  await user.keyboard("{Escape}");
  expect(close).toHaveBeenCalledOnce();
});
it("supports find-only, disabled, read-only, optional controls and errors", async () => {
  const user = userEvent.setup();
  const { rerender } = render(
    <FindReplace
      defaultText="abc"
      defaultQuery="a"
      allowReplace={false}
      enabledOptions={["matchCase"]}
    />,
  );
  expect(screen.queryByRole("textbox", { name: "Replace" })).toBeNull();
  expect(
    screen.queryByRole("button", { name: "Use regular expression" }),
  ).toBeNull();
  expect(screen.queryByRole("button", { name: "Show replace" })).toBeNull();
  rerender(
    <FindReplace
      text="abc"
      query="["
      defaultReplaceOpen
      replaceOpen
      options={{ ...defaultFindOptions, regex: true }}
      readOnly
    />,
  );
  expect(
    screen.getByRole("textbox", { name: "Find" }).getAttribute("aria-invalid"),
  ).toBe("true");
  expect(screen.getByRole("status").textContent).toContain(
    "Invalid regular expression",
  );
  expect(
    (
      screen.getByRole("button", {
        name: "Replace all matches",
      }) as HTMLButtonElement
    ).disabled,
  ).toBe(true);
  rerender(<FindReplace text="abc" query="a" disabled />);
  expect(
    (screen.getByRole("textbox", { name: "Find" }) as HTMLInputElement)
      .disabled,
  ).toBe(true);
  await user.click(screen.getByRole("button", { name: "Next match" }));
});
