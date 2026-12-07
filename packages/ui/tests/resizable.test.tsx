import { createRef, useState } from "react";
import { afterEach, expect, it, vi } from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { Resizable, ResizablePanel, ResizableHandle } from "../src";
afterEach(cleanup);

it("forwards native attributes and refs and clamps keyboard resizing to both adjacent limits", () => {
  const group = createRef<HTMLDivElement>(),
    panel = createRef<HTMLDivElement>(),
    handle = createRef<HTMLDivElement>();
  const change = vi.fn();
  render(
    <Resizable ref={group} data-testid="group" onValueChange={change}>
      <ResizablePanel
        ref={panel}
        id="first"
        defaultSize={40}
        minSize={20}
        maxSize={70}
      >
        Editor
      </ResizablePanel>
      <ResizableHandle
        ref={handle}
        aria-label="Resize editor"
        className="custom"
      />
      <ResizablePanel defaultSize={60} minSize={35}>
        Preview
      </ResizablePanel>
    </Resizable>,
  );
  const separator = screen.getByRole("separator", { name: "Resize editor" });
  expect(group.current).toBe(screen.getByTestId("group"));
  expect(panel.current?.id).toBe("first");
  expect(handle.current).toBe(separator);
  expect(separator.classList.contains("custom")).toBe(true);
  expect(separator.getAttribute("aria-orientation")).toBe("vertical");
  expect(separator.getAttribute("aria-valuemin")).toBe("20");
  expect(separator.getAttribute("aria-valuemax")).toBe("65");
  fireEvent.keyDown(separator, { key: "ArrowRight" });
  expect(separator.getAttribute("aria-valuenow")).toBe("43");
  fireEvent.keyDown(separator, { key: "End" });
  expect(change).toHaveBeenLastCalledWith([65, 35]);
  fireEvent.keyDown(separator, { key: "Home" });
  expect(change).toHaveBeenLastCalledWith([20, 80]);
});

it("keeps controlled multi-panel and nested vertical sizes independent", () => {
  const onChange = vi.fn();
  function Example() {
    const [sizes, setSizes] = useState([25, 45, 30]);
    return (
      <Resizable
        value={sizes}
        onValueChange={(next) => {
          onChange(next);
          setSizes(next);
        }}
      >
        <ResizablePanel minSize={15}>Sidebar</ResizablePanel>
        <ResizableHandle aria-label="Resize sidebar" />
        <ResizablePanel minSize={25}>
          <Resizable
            orientation="vertical"
            defaultValue={[30, 70]}
            keyboardStep={5}
          >
            <ResizablePanel minSize={20}>Top</ResizablePanel>
            <ResizableHandle aria-label="Resize top" showGrip={false} />
            <ResizablePanel minSize={30}>Bottom</ResizablePanel>
          </Resizable>
        </ResizablePanel>
        <ResizableHandle aria-label="Resize detail" disabled />
        <ResizablePanel minSize={15}>Detail</ResizablePanel>
      </Resizable>
    );
  }
  render(<Example />);
  const sidebar = screen.getByRole("separator", { name: "Resize sidebar" });
  const nested = screen.getByRole("separator", { name: "Resize top" });
  fireEvent.keyDown(sidebar, { key: "End" });
  expect(onChange).toHaveBeenLastCalledWith([45, 25, 30]);
  fireEvent.keyDown(nested, { key: "ArrowDown" });
  expect(nested.getAttribute("aria-orientation")).toBe("horizontal");
  expect(nested.getAttribute("aria-valuenow")).toBe("35");
  expect(nested.children).toHaveLength(0);
  expect(onChange).toHaveBeenCalledTimes(1);
  const disabled = screen.getByRole("separator", { name: "Resize detail" });
  expect(disabled.getAttribute("aria-disabled")).toBe("true");
  fireEvent.keyDown(disabled, { key: "Home" });
  expect(onChange).toHaveBeenCalledTimes(1);
});

it("keeps hidden panel state mounted and restores the original share", () => {
  function Example({ hidden }: { hidden: boolean }) {
    return (
      <Resizable data-testid="split">
        <ResizablePanel defaultSize={40}>
          <input defaultValue="Draft" />
        </ResizablePanel>
        <ResizableHandle aria-label="Resize" />
        <ResizablePanel defaultSize={60} hidden={hidden}>
          Preview
        </ResizablePanel>
      </Resizable>
    );
  }
  const view = render(<Example hidden={false} />);
  const handle = screen.getByRole("separator");
  fireEvent.keyDown(handle, { key: "ArrowRight" });
  fireEvent.change(screen.getByRole("textbox"), {
    target: { value: "Changed" },
  });
  view.rerender(<Example hidden />);
  expect(screen.queryByRole("separator")).toBeNull();
  expect(screen.getByTestId("split").style.gridTemplateColumns).not.toContain(
    "var(--ss-resizebar-size)",
  );
  view.rerender(<Example hidden={false} />);
  expect(screen.getByRole("separator").getAttribute("aria-valuenow")).toBe(
    "43",
  );
  expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe(
    "Changed",
  );
});

it("does not mutate controlled sizes if the caller rejects an update", () => {
  const change = vi.fn();
  render(
    <Resizable value={[30, 70]} onValueChange={change}>
      <ResizablePanel>First</ResizablePanel>
      <ResizableHandle />
      <ResizablePanel>Second</ResizablePanel>
    </Resizable>,
  );
  const handle = screen.getByRole("separator");
  fireEvent.keyDown(handle, { key: "ArrowRight" });
  expect(change).toHaveBeenCalledWith([33, 67]);
  expect(handle.getAttribute("aria-valuenow")).toBe("30");
});
