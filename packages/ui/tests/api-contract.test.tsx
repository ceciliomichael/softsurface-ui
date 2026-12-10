import { createRef, useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Accordion,
  Alert,
  AlertDialog,
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  IconButton,
  ButtonGroup,
  Card,
  Checkbox,
  Dialog,
  CommandPalette,
  Drawer,
  Dropdown,
  DropdownMenu,
  EmptyState,
  FormField,
  Input,
  Textarea,
  NumberInput,
  Pagination,
  Popover,
  Progress,
  Questionnaire,
  RadioGroup,
  Select,
  Separator,
  Skeleton,
  Slider,
  RangeSlider,
  ColorPicker,
  Calendar,
  DatePicker,
  DateRangePicker,
  DateTimePicker,
  TimePicker,
  Spinner,
  Switch,
  Table,
  Tabs,
  Stepper,
  Sidebar,
  FindReplace,
  CodeEditor,
  Toast,
  Toggle,
  ToggleGroup,
  Tooltip,
} from "../src";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const options = [
  { value: "a", label: "Alpha" },
  { value: "b", label: "Beta" },
  { value: "c", label: "Disabled", disabled: true },
];
const tabs = options.map((option) => ({
  ...option,
  content: option.label + " panel",
}));
const items = [
  { id: "a", title: "First", content: "First panel" },
  { id: "b", title: "Second", content: "Second panel" },
];
const questions = [
  { id: "choice", label: "Choice", type: "single" as const, options },
];

describe("shared component API", () => {
  it("forwards className, style, id, data attributes and refs on all 49 documented targets", () => {
    const nodes = new Map<string, HTMLElement>();
    function attributes(id: string) {
      return {
        id,
        "data-testid": id,
        className: "custom-test-class",
        style: { marginTop: 7 },
        ref: (element: HTMLElement | null) => {
          if (element) nodes.set(id, element);
          else nodes.delete(id);
        },
      };
    }
    const { unmount } = render(
      <>
        <Accordion {...attributes("accordion")} items={items} />
        <Alert {...attributes("alert")} title="Alert" />
        <AlertDialog
          {...attributes("alert-dialog")}
          title="Confirm"
          description="Delete?"
          onConfirm={() => {}}
        />
        <Avatar {...attributes("avatar")} name="Alex Morgan" />
        <Badge {...attributes("badge")}>Active</Badge>
        <Breadcrumb {...attributes("breadcrumb")} items={[{ label: "Home" }]} />
        <Button {...attributes("button")}>Save</Button>
        <IconButton {...attributes("icon-button")} label="Icon">
          <svg />
        </IconButton>
        <ButtonGroup {...attributes("button-group")} label="Actions">
          <Button>Save</Button>
        </ButtonGroup>
        <Card {...attributes("card")}>Card</Card>
        <Checkbox {...attributes("checkbox")} label="Checkbox" />
        <Dialog {...attributes("dialog")} title="Dialog" />
        <CommandPalette {...attributes("command-palette")} items={[]} />
        <Drawer {...attributes("drawer")} title="Drawer" />
        <Dropdown
          {...attributes("dropdown")}
          label="Dropdown"
          options={options}
        />
        <DropdownMenu
          {...attributes("dropdown-menu")}
          label="Menu"
          items={[{ id: "a", label: "Edit", onSelect: () => {} }]}
        />
        <EmptyState {...attributes("empty-state")} title="Empty" />
        <FormField
          {...attributes("form-field")}
          label="Field"
          htmlFor="field-input"
        >
          <Input id="field-input" />
        </FormField>
        <Input
          {...attributes("input")}
          aria-label="Input"
          leadingIcon={<svg />}
        />
        <Textarea {...attributes("textarea")} aria-label="Textarea" />
        <NumberInput {...attributes("number-input")} aria-label="Number" />
        <Pagination {...attributes("pagination")} totalPages={3} />
        <Popover {...attributes("popover")} label="Popover">
          Content
        </Popover>
        <Progress {...attributes("progress")} label="Progress" value={20} />
        <Questionnaire {...attributes("questionnaire")} questions={questions} />
        <RadioGroup
          {...attributes("radio-group")}
          label="Radio"
          options={options}
        />
        <Select {...attributes("select")} label="Select" options={options} />
        <Separator {...attributes("separator")} />
        <Skeleton {...attributes("skeleton")} />
        <Slider {...attributes("slider")} label="Slider" />
        <RangeSlider {...attributes("range-slider")} label="Range" />
        <ColorPicker {...attributes("color-picker")} label="Accent" />
        <Calendar {...attributes("calendar")} />
        <DatePicker {...attributes("date-picker")} label="Date" />
        <DateRangePicker {...attributes("date-range-picker")} label="Dates" />
        <DateTimePicker {...attributes("date-time-picker")} label="Schedule" />
        <TimePicker {...attributes("time-picker")} label="Time" />
        <Spinner {...attributes("spinner")} />
        <Switch {...attributes("switch")} label="Switch" />
        <Table {...attributes("table")} columns={["Name"]}>
          <tr>
            <td>Alex</td>
          </tr>
        </Table>
        <Tabs {...attributes("tabs")} label="Tabs" items={tabs} />
        <Stepper {...attributes("stepper")} label="Steps" items={options} />
        <Sidebar {...attributes("sidebar")} />
        <FindReplace {...attributes("find-replace")} />
        <CodeEditor {...attributes("code-editor")} />
        <Toast {...attributes("toast")} title="Toast" />
        <Toggle {...attributes("toggle")} label="Toggle" />
        <ToggleGroup
          {...attributes("toggle-group")}
          label="Group"
          items={options}
        />
        <Tooltip {...attributes("tooltip")} content="Help">
          Help
        </Tooltip>
      </>,
    );
    expect(nodes.size).toBe(49);
    for (const [id, node] of nodes) {
      expect(node).toBe(screen.getByTestId(id));
      expect(node.id).toBe(id);
      expect(node.classList.contains("custom-test-class")).toBe(true);
      expect(node.style.marginTop).toBe("7px");
    }
    expect(screen.getByTestId("input").tagName).toBe("INPUT");
    expect(screen.getByTestId("table").tagName).toBe("TABLE");
    expect(screen.getByTestId("switch").tagName).toBe("BUTTON");
    expect(screen.getByTestId("command-palette").tagName).toBe("DIALOG");
    expect(screen.getByTestId("stepper").tagName).toBe("DIV");
    expect(screen.getByTestId("sidebar").tagName).toBe("ASIDE");
    unmount();
    expect(nodes.size).toBe(0);
  });

  it("supports beginner-friendly defaults and native form values, including reset", async () => {
    const user = userEvent.setup();
    const changed = vi.fn();
    render(
      <form aria-label="Preferences">
        <Input
          name="text"
          aria-label="Text"
          defaultValue="initial"
          onValueChange={changed}
        />
        <Checkbox name="check" label="Checkbox" defaultChecked />
        <Switch name="switch" label="Switch" defaultChecked value="enabled" />
        <Select
          name="select"
          label="Select"
          options={options}
          defaultValue="a"
        />
        <RadioGroup
          name="radio"
          label="Radio"
          options={options}
          defaultValue="a"
        />
        <Dropdown
          name="dropdown"
          label="Dropdown"
          options={options}
          defaultValue="a"
        />
        <NumberInput name="number" aria-label="Number" defaultValue={2} />
        <Slider name="slider" label="Slider" defaultValue={20} />
        <Button type="reset">Reset</Button>
      </form>,
    );
    const form = screen.getByRole("form", {
      name: "Preferences",
    }) as HTMLFormElement;
    const data = () => Object.fromEntries(new FormData(form).entries());
    expect(data()).toEqual({
      text: "initial",
      check: "on",
      switch: "enabled",
      select: "a",
      radio: "a",
      dropdown: "a",
      number: "2",
      slider: "20",
    });
    await user.clear(screen.getByRole("textbox", { name: "Text" }));
    await user.type(screen.getByRole("textbox", { name: "Text" }), "updated");
    expect(changed).toHaveBeenLastCalledWith("updated");
    await user.click(screen.getByRole("checkbox", { name: "Checkbox" }));
    await user.click(screen.getByRole("switch", { name: "Switch" }));
    await user.click(screen.getByRole("combobox", { name: "Select" }));
    await user.click(
      within(screen.getByRole("listbox", { name: "Select" })).getByRole(
        "option",
        { name: "Beta" },
      ),
    );
    await user.click(
      within(screen.getByRole("group", { name: "Radio" })).getByRole("radio", {
        name: "Beta",
      }),
    );
    await user.click(screen.getByRole("button", { name: "Dropdown" }));
    await user.click(
      within(screen.getByRole("listbox", { name: "Dropdown" })).getByRole(
        "option",
        { name: "Beta" },
      ),
    );
    await user.click(screen.getByRole("button", { name: "Increase value" }));
    fireEvent.change(screen.getByRole("slider", { name: "Slider" }), {
      target: { value: "45" },
    });
    expect(data()).toEqual({
      text: "updated",
      select: "b",
      radio: "b",
      dropdown: "b",
      number: "3",
      slider: "45",
    });
    await user.click(screen.getByRole("button", { name: "Reset" }));
    await waitFor(() =>
      expect(data()).toEqual({
        text: "initial",
        check: "on",
        switch: "enabled",
        select: "a",
        radio: "a",
        dropdown: "a",
        number: "2",
        slider: "20",
      }),
    );
  });

  it("keeps controlled state in the caller and provides native events alongside value callbacks", async () => {
    const user = userEvent.setup();
    const checkedChange = vi.fn(),
      valueChange = vi.fn(),
      nativeChange = vi.fn();
    render(
      <>
        <Switch
          label="Controlled switch"
          checked={false}
          onCheckedChange={checkedChange}
        />
        <Dropdown
          label="Controlled dropdown"
          value="a"
          options={options}
          onValueChange={valueChange}
        />
        <Input
          aria-label="Text"
          onChange={nativeChange}
          onValueChange={valueChange}
        />
      </>,
    );
    const toggle = screen.getByRole("switch", { name: "Controlled switch" });
    await user.click(toggle);
    expect(checkedChange).toHaveBeenCalledWith(true);
    expect(toggle.getAttribute("aria-checked")).toBe("false");
    await user.click(
      screen.getByRole("button", { name: "Controlled dropdown" }),
    );
    await user.click(screen.getByRole("option", { name: "Beta" }));
    expect(valueChange).toHaveBeenCalledWith("b");
    expect(
      screen.getByRole("button", { name: "Controlled dropdown" }).textContent,
    ).toContain("Alpha");
    await user.type(screen.getByRole("textbox", { name: "Text" }), "x");
    expect(nativeChange.mock.calls[0][0].type).toBe("change");
    expect(valueChange).toHaveBeenLastCalledWith("x");
  });

  it("provides local state for navigation, selection groups and questionnaires", async () => {
    const user = userEvent.setup();
    const change = vi.fn();
    render(
      <>
        <Toggle label="Pin" defaultPressed />
        <ToggleGroup
          label="Multiple"
          type="multiple"
          defaultValue={["a"]}
          items={options}
          onValueChange={change}
        />
        <Tabs label="Views" items={tabs} defaultValue="a" />
        <Accordion items={items} defaultValue={["a"]} />
        <Pagination totalPages={4} />
        <Questionnaire questions={questions} defaultValue={{ choice: "a" }} />
      </>,
    );
    const pin = screen.getByRole("button", { name: "Pin" });
    await user.click(pin);
    expect(pin.getAttribute("aria-pressed")).toBe("false");
    const group = screen.getByRole("group", { name: "Multiple" });
    await user.click(within(group).getByRole("button", { name: "Beta" }));
    expect(change).toHaveBeenLastCalledWith(["a", "b"]);
    expect(
      within(group)
        .getByRole("button", { name: "Beta" })
        .getAttribute("aria-pressed"),
    ).toBe("true");
    await user.click(within(group).getByRole("button", { name: "Disabled" }));
    expect(change).toHaveBeenCalledTimes(1);
    await user.click(screen.getByRole("tab", { name: "Beta" }));
    expect(screen.getByRole("tabpanel").textContent).toBe("Beta panel");
    await user.click(screen.getByRole("button", { name: "Second" }));
    expect(
      screen
        .getByRole("button", { name: "Second" })
        .getAttribute("aria-expanded"),
    ).toBe("true");
    await user.click(screen.getByRole("button", { name: "Next" }));
    expect(
      screen
        .getByRole("button", { name: "Page 2" })
        .getAttribute("aria-current"),
    ).toBe("page");
    await user.click(
      within(screen.getByRole("group", { name: "Choice" })).getByRole("radio", {
        name: "Beta",
      }),
    );
    expect(
      (
        within(screen.getByRole("group", { name: "Choice" })).getByRole(
          "radio",
          { name: "Beta" },
        ) as HTMLInputElement
      ).checked,
    ).toBe(true);
  });

  it("supports descriptive buttons without changing their native control contract", async () => {
    const user = userEvent.setup();
    const ref = createRef<HTMLButtonElement>();
    const submit = vi.fn((event: React.FormEvent) => event.preventDefault());
    const { rerender } = render(
      <form onSubmit={submit}>
        <span id="extra">Additional help</span>
        <Button
          ref={ref}
          type="submit"
          aria-describedby="extra"
          description="Manage your preferences"
          align="start"
          leadingIcon={<svg data-testid="leading" />}
          trailingIcon={<svg data-testid="trailing" />}
        >
          <span>Settings</span>
        </Button>
      </form>,
    );
    const button = screen.getByRole("button", { name: "Settings" });
    expect(ref.current).toBe(button);
    expect(button.getAttribute("aria-describedby")?.split(" ")[0]).toBe(
      "extra",
    );
    expect(
      screen.getByRole("button", {
        name: "Settings",
        description: "Additional help Manage your preferences",
      }),
    ).toBe(button);
    for (const id of ["leading", "trailing"]) {
      expect(
        screen.getByTestId(id).parentElement?.getAttribute("aria-hidden"),
      ).toBe("true");
    }
    for (const name of ["description", "align", "wrap"]) {
      expect(button.hasAttribute(name)).toBe(false);
    }
    await user.click(button);
    expect(submit).toHaveBeenCalledOnce();
    rerender(
      <Button ref={ref} aria-label="Open settings" description="Help" disabled>
        Settings
      </Button>,
    );
    const disabled = screen.getByRole("button", {
      name: "Open settings",
      description: "Help",
    });
    expect((disabled as HTMLButtonElement).disabled).toBe(true);
    expect(ref.current).toBe(disabled);
  });

  it("supports accessible icon slots and customizable overlay triggers", async () => {
    const user = userEvent.setup();
    const select = vi.fn();
    const ref = createRef<HTMLButtonElement>();
    const icon = <svg data-testid="custom-icon" viewBox="0 0 24 24" />;
    render(
      <>
        <Button ref={ref} leadingIcon={icon} trailingIcon={<svg />}>
          Save
        </Button>
        <Tooltip content="Helpful information">
          <Button>Help</Button>
        </Tooltip>
        <DropdownMenu
          label="More actions"
          iconOnly
          triggerContent={<svg />}
          align="end"
          triggerProps={{ size: "sm", variant: "ghost" }}
          items={[
            { id: "edit", label: "Edit", icon: <svg />, onSelect: select },
          ]}
        />
        <Popover label="Filters" triggerProps={{ leadingIcon: <svg /> }}>
          Filters content
        </Popover>
      </>,
    );
    const button = screen.getByRole("button", { name: "Save" });
    expect(ref.current).toBe(button);
    expect(
      screen
        .getByTestId("custom-icon")
        .parentElement?.getAttribute("aria-hidden"),
    ).toBe("true");
    const help = screen.getByRole("button", { name: "Help" });
    expect(help.getAttribute("aria-describedby")).toBe(
      screen.getByRole("tooltip", { hidden: true }).id,
    );
    const menu = screen.getByRole("button", { name: "More actions" });
    expect(menu.querySelector("svg")).not.toBeNull();
    await user.click(menu);
    await user.click(screen.getByRole("menuitem", { name: "Edit" }));
    expect(select).toHaveBeenCalledOnce();
    expect(menu.getAttribute("aria-expanded")).toBe("false");
    await user.click(screen.getByRole("button", { name: "Filters" }));
    expect(screen.getByText("Filters content")).toBeTruthy();
    await user.keyboard("{Escape}");
    expect(screen.queryByText("Filters content")).toBeNull();
  });

  it("dismisses tooltips on pointer and keyboard activation without swallowing actions", async () => {
    const user = userEvent.setup();
    const activate = vi.fn((event: React.MouseEvent) =>
      event.stopPropagation(),
    );
    const capture = vi.fn();
    render(
      <>
        <button>Previous</button>
        <Tooltip content="Helpful information" onClickCapture={capture}>
          <Button onClick={activate}>Help</Button>
        </Tooltip>
        <button>Next</button>
      </>,
    );
    const trigger = screen.getByRole("button", { name: "Help" });
    const wrapper = trigger.closest("[data-open]")!;
    const tooltip = screen.getByRole("tooltip", { hidden: true });
    trigger.focus();
    expect(wrapper.getAttribute("data-open")).toBe("false");
    fireEvent.pointerEnter(wrapper, { pointerType: "mouse" });
    expect(wrapper.getAttribute("data-open")).toBe("false");
    await user.hover(trigger);
    expect(wrapper.getAttribute("data-open")).toBe("true");
    await user.click(trigger);
    expect(wrapper.getAttribute("data-open")).toBe("false");
    expect(document.activeElement).toBe(trigger);
    expect(trigger.getAttribute("aria-describedby")).toBe(tooltip.id);
    expect(activate).toHaveBeenCalledTimes(1);
    expect(capture).toHaveBeenCalledTimes(1);
    await user.unhover(trigger);
    await user.hover(trigger);
    expect(wrapper.getAttribute("data-open")).toBe("true");
    await user.unhover(trigger);
    await user.tab();
    await user.tab({ shift: true });
    expect(wrapper.getAttribute("data-open")).toBe("true");
    await user.keyboard("{Enter}");
    expect(wrapper.getAttribute("data-open")).toBe("false");
    expect(document.activeElement).toBe(trigger);
    await user.tab();
    await user.tab({ shift: true });
    expect(wrapper.getAttribute("data-open")).toBe("true");
    await user.keyboard(" ");
    expect(wrapper.getAttribute("data-open")).toBe("false");
    expect(activate).toHaveBeenCalledTimes(3);
    screen.getByRole("button", { name: "Previous" }).focus();
    trigger.focus();
    expect(wrapper.getAttribute("data-open")).toBe("false");
    await user.tab();
    await user.tab({ shift: true });
    await user.keyboard("{Escape}");
    expect(wrapper.getAttribute("data-open")).toBe("false");
    expect(activate).toHaveBeenCalledTimes(3);
  });

  it("supports controlled overlay dismissal and uncontrolled dialogs", async () => {
    // jsdom lacks the browser's modal API; emulate its open attribute and close event.
    const proto = HTMLDialogElement.prototype;
    const originalShow = Object.getOwnPropertyDescriptor(proto, "showModal");
    const originalClose = Object.getOwnPropertyDescriptor(proto, "close");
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
    try {
      const user = userEvent.setup();
      const confirm = vi.fn();
      function Example() {
        const [open, setOpen] = useState(true);
        return <Toast title="Saved" open={open} onOpenChange={setOpen} />;
      }
      render(
        <>
          <Dialog title="Example dialog" defaultOpen />
          <AlertDialog
            title="Confirm"
            description="Continue?"
            defaultOpen
            onConfirm={confirm}
          />
          <Example />
        </>,
      );
      const dialog = screen.getByRole("dialog", {
        name: "Example dialog",
      }) as HTMLDialogElement;
      expect(dialog.open).toBe(true);
      await user.click(
        within(dialog).getByRole("button", { name: "Close dialog" }),
      );
      expect(dialog.open).toBe(false);
      const alert = screen.getByRole("alertdialog", {
        name: "Confirm",
      }) as HTMLDialogElement;
      await user.click(within(alert).getByRole("button", { name: "Confirm" }));
      expect(confirm).toHaveBeenCalledOnce();
      expect(alert.open).toBe(false);
      await user.click(
        screen.getByRole("button", { name: "Dismiss notification" }),
      );
      expect(screen.queryByText("Saved")).toBeNull();
    } finally {
      if (originalShow) Object.defineProperty(proto, "showModal", originalShow);
      else Reflect.deleteProperty(proto, "showModal");
      if (originalClose) Object.defineProperty(proto, "close", originalClose);
      else Reflect.deleteProperty(proto, "close");
    }
  });
});
