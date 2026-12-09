import {
  cleanup,
  render,
  screen,
  within,
  waitFor,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  Sidebar,
  SidebarHeader,
  SidebarBrand,
  SidebarFooter,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarToggle,
  SidebarDrawer,
  useSidebar,
} from "../src";

afterEach(cleanup);

function Fixture({
  controlled,
  change,
}: {
  controlled?: boolean;
  change?: (collapsed: boolean) => void;
}) {
  return (
    <Sidebar
      collapsible="icon"
      collapsed={controlled}
      onCollapsedChange={change}
      label="Workspace"
    >
      <SidebarHeader>
        <SidebarToggle />
      </SidebarHeader>
      <SidebarContent aria-label="Navigation">
        <SidebarGroup dividerAfter>
          <SidebarItem active href="#overview" icon={<svg />}>
            Overview
          </SidebarItem>
        </SidebarGroup>
        <SidebarGroup
          label="Management"
          collapsible
          icon={<svg />}
          defaultOpen={false}
        >
          <SidebarItem href="#members">Members</SidebarItem>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter collapsedContent="Compact account">
        Full account
      </SidebarFooter>
    </Sidebar>
  );
}

describe("Sidebar", () => {
  it("renders custom header images, plain navigation and independent count badges", async () => {
    const user = userEvent.setup();
    render(<Sidebar collapsible="icon"><SidebarHeader>
      <SidebarBrand icon={<img src="/favicon.ico" alt="" data-testid="brand-image" />} trailing={<SidebarToggle />}>Workspace</SidebarBrand>
    </SidebarHeader><SidebarContent>
      <SidebarItem badge={4} active>Projects</SidebarItem>
      <SidebarItem collapsedIcon={<svg data-testid="compact-icon" />}>Settings</SidebarItem>
    </SidebarContent></Sidebar>);
    const projects=screen.getByRole("button",{name:"Projects"});
    expect(projects.querySelector("[data-sidebar-icon]")).toBeNull();
    expect(projects.querySelector('[data-count="true"]')?.textContent).toBe("4");
    expect(screen.getByTestId("brand-image").getAttribute("src")).toBe("/favicon.ico");
    expect(screen.queryByTestId("compact-icon")).toBeNull();
    await user.click(screen.getByRole("button",{name:"Collapse sidebar"}));
    expect(projects.querySelector("[data-sidebar-icon]")).toBeNull();
    expect(screen.getByTestId("compact-icon")).toBeTruthy();
  });
  it("preserves native links and button behavior, active state, and refs", async () => {
    const user = userEvent.setup();
    const link = createRef<HTMLAnchorElement>();
    const button = createRef<HTMLButtonElement>();
    const clicked = vi.fn();
    const submit = vi.fn((event: React.FormEvent) => event.preventDefault());
    render(
      <form onSubmit={submit}>
        <Sidebar>
          <SidebarContent aria-label="Navigation">
            <SidebarItem ref={link} href="#overview" active>
              Overview
            </SidebarItem>
            <SidebarItem ref={button} onClick={clicked}>
              New project
            </SidebarItem>
            <SidebarItem href="#blocked" disabled onClick={clicked}>
              Blocked
            </SidebarItem>
            <SidebarItem disabled>Disabled action</SidebarItem>
          </SidebarContent>
        </Sidebar>
      </form>,
    );
    expect(link.current).toBe(screen.getByRole("link", { name: "Overview" }));
    expect(link.current?.getAttribute("aria-current")).toBe("page");
    expect(button.current).toBe(
      screen.getByRole("button", { name: "New project" }),
    );
    expect(button.current?.type).toBe("button");
    const blocked = screen.getByRole("link", { name: "Blocked" });
    expect(blocked.getAttribute("href")).toBeNull();
    expect(blocked.getAttribute("aria-disabled")).toBe("true");
    expect(blocked.tabIndex).toBe(-1);
    await user.click(blocked);
    await user.click(screen.getByRole("button", { name: "Disabled action" }));
    expect(clicked).not.toHaveBeenCalled();
    await user.click(button.current!);
    expect(clicked).toHaveBeenCalledOnce();
    expect(submit).not.toHaveBeenCalled();
  });

  it("keeps group disclosure state while collapsing into an icon rail", async () => {
    const user = userEvent.setup();
    render(<Fixture />);
    const sidebar = screen.getByRole("complementary", { name: "Workspace" });
    const group = screen.getByRole("button", { name: "Management" });
    expect(group.getAttribute("aria-expanded")).toBe("false");
    await user.click(group);
    expect(group.getAttribute("aria-expanded")).toBe("true");
    const overview = screen.getByRole("link", { name: "Overview" });
    await user.click(screen.getByRole("button", { name: "Collapse sidebar" }));
    expect(sidebar.getAttribute("data-collapsed")).toBe("true");
    expect(overview.getAttribute("data-rail")).toBe("true");
    expect(screen.getByText("Full account").closest("[inert]")).not.toBeNull();
    const flyout = screen.getByRole("button", { name: "Management" });
    await user.click(flyout);
    expect(flyout.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByRole("link", { name: "Members" })).toBeTruthy();
    await user.keyboard("{Escape}");
    expect(flyout.getAttribute("aria-expanded")).toBe("false");
    await user.click(screen.getByRole("button", { name: "Expand sidebar" }));
    expect(sidebar.getAttribute("data-collapsed")).toBe("false");
    expect(
      screen
        .getByRole("button", { name: "Management" })
        .getAttribute("aria-expanded"),
    ).toBe("true");
    expect(screen.getByRole("link", { name: "Members" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Overview" })).toBe(overview);
  });

  it("keeps controlled collapse caller-owned and ignores collapse in permanent mode", async () => {
    const user = userEvent.setup();
    const change = vi.fn();
    const { rerender } = render(<Fixture controlled={false} change={change} />);
    await user.click(screen.getByRole("button", { name: "Collapse sidebar" }));
    expect(change).toHaveBeenCalledExactlyOnceWith(true);
    expect(
      screen
        .getByRole("complementary", { name: "Workspace" })
        .getAttribute("data-collapsed"),
    ).toBe("false");
    rerender(<Fixture controlled={true} change={change} />);
    expect(
      screen
        .getByRole("complementary", { name: "Workspace" })
        .getAttribute("data-collapsed"),
    ).toBe("true");
    rerender(
      <Sidebar collapsible="none" collapsed>
        <SidebarHeader>
          <SidebarToggle />
        </SidebarHeader>
      </Sidebar>,
    );
    expect(
      screen.getByRole("complementary").getAttribute("data-collapsed"),
    ).toBe("false");
    expect(screen.queryByRole("button", { name: "Expand sidebar" })).toBeNull();
  });

  it("makes offcanvas content inert and supports custom collapse controls", async () => {
    const user = userEvent.setup();
    function Custom() {
      const { toggle } = useSidebar();
      return <button onClick={toggle}>Custom collapse</button>;
    }
    const { rerender } = render(
      <Sidebar collapsible="offcanvas">
        <SidebarHeader>
          <Custom />
        </SidebarHeader>
        <SidebarContent>
          <SidebarItem>Home</SidebarItem>
        </SidebarContent>
      </Sidebar>,
    );
    await user.click(screen.getByRole("button", { name: "Custom collapse" }));
    expect(
      screen.getByRole("complementary").getAttribute("data-collapsed"),
    ).toBe("true");
    expect(screen.getByText("Home").closest("[inert]")).not.toBeNull();
    rerender(
      <Sidebar collapsible="offcanvas" collapsed={false}>
        <SidebarContent>
          <SidebarItem>Home</SidebarItem>
        </SidebarContent>
      </Sidebar>,
    );
    expect(screen.getByText("Home").closest("[inert]")).toBeNull();
  });

  it("closes a mobile drawer on activation unless explicitly prevented", async () => {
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
      const change = vi.fn();
      render(
        <SidebarDrawer
          title="Mobile navigation"
          defaultOpen
          onOpenChange={change}
        >
          <SidebarContent>
            <SidebarItem onClick={(event) => event.preventDefault()}>
              Stay
            </SidebarItem>
            <SidebarItem>Go</SidebarItem>
          </SidebarContent>
        </SidebarDrawer>,
      );
      const dialog = screen.getByRole("dialog", { name: "Mobile navigation" });
      await user.click(within(dialog).getByRole("button", { name: "Stay" }));
      expect(change).not.toHaveBeenCalled();
      await user.click(within(dialog).getByRole("button", { name: "Go" }));
      expect(change).toHaveBeenCalledExactlyOnceWith(false);
      await waitFor(() => expect(dialog.hasAttribute("open")).toBe(false));
    } finally {
      cleanup();
      if (originalShow) Object.defineProperty(proto, "showModal", originalShow);
      else Reflect.deleteProperty(proto, "showModal");
      if (originalClose) Object.defineProperty(proto, "close", originalClose);
      else Reflect.deleteProperty(proto, "close");
    }
  });
});
