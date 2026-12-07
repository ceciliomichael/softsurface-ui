"use client";
import "../../utilities/focusModality";
import type { ReactNode } from "react";
import { cx } from "../../utilities/classes";
import type { ControlSize, RootProps } from "../../utilities/types";
import { Chevron } from "../../utilities/Chevron";
import {
  DropdownMenu,
  type MenuLinkProps,
  type MenuItem,
  type MenuLinkItem,
} from "../dropdown-menu/DropdownMenu";
import s from "./Breadcrumb.module.css";

export interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: ReactNode;
  renderLink?: (props: MenuLinkProps) => ReactNode;
}

export interface BreadcrumbProps extends RootProps<"nav"> {
  items: BreadcrumbItem[];
  label?: string;
  variant?: "default" | "ghost" | "outline" | "soft";
  underline?: "none" | "hover" | "always";
  size?: ControlSize;
  separatorStyle?: "chevron" | "slash" | "dot" | "none";
  separator?: ReactNode;
  maxItems?: number;
  collapseMode?: "ellipsis" | "dropdown";
}

function ItemContent({ item }: { item: BreadcrumbItem }) {
  return (
    <>
      {item.icon != null && (
        <span className={s.icon} aria-hidden="true">
          {item.icon}
        </span>
      )}
      <span className={s.text} title={item.label}>
        {item.label}
      </span>
    </>
  );
}

function Crumb({ item, current }: { item: BreadcrumbItem; current: boolean }) {
  if (current || !item.href) {
    return (
      <span className={s.crumb} aria-current={current ? "page" : undefined}>
        <ItemContent item={item} />
      </span>
    );
  }
  const link: MenuLinkProps = {
    href: item.href,
    className: s.crumb,
    children: <ItemContent item={item} />,
  };
  return item.renderLink ? item.renderLink(link) : <a {...link} />;
}

function CollapsedItems({
  items,
  mode,
  size,
}: {
  items: BreadcrumbItem[];
  mode: NonNullable<BreadcrumbProps["collapseMode"]>;
  size: ControlSize;
}) {
  if (mode === "dropdown" && items.some((item) => item.href)) {
    const menuItems: (MenuLinkItem | MenuItem)[] = items.map((item, index) => {
      const common = { id: String(index), label: item.label, icon: item.icon };
      if (item.href) {
        return { ...common, href: item.href, renderLink: item.renderLink };
      }
      return { ...common, disabled: true, onSelect: () => {} };
    });
    return (
      <DropdownMenu
        label="Show intermediate pages"
        className={s.collapsed}
        items={menuItems}
        triggerProps={{ variant: "ghost", size, className: s.overflowTrigger }}
        triggerContent={<span className={s.text}>…</span>}
      />
    );
  }
  return (
    <span
      className={s.crumb}
      title={items.map((item) => item.label).join(" / ")}
      aria-label="Intermediate pages omitted"
    >
      <span className={s.text}>…</span>
    </span>
  );
}

export function Breadcrumb({
  items,
  label = "Breadcrumb",
  variant = "default",
  underline = "none",
  size = "md",
  separatorStyle = "chevron",
  separator,
  maxItems,
  collapseMode = "ellipsis",
  className,
  ...props
}: BreadcrumbProps) {
  const limit = Math.max(3, Math.floor(maxItems ?? items.length));
  const hidden = items.length > limit;
  const omitted = hidden ? items.slice(1, items.length - (limit - 2)) : [];
  const visible = hidden
    ? [items[0], null, ...items.slice(-(limit - 2))]
    : items;

  let divider: ReactNode;
  if (separator != null) {
    divider = (
      <span className={s.customSeparator} aria-hidden="true">
        {separator}
      </span>
    );
  } else if (separatorStyle === "chevron") {
    divider = <Chevron className={s.separator} />;
  } else if (separatorStyle !== "none") {
    divider = (
      <span className={s.customSeparator} aria-hidden="true">
        {separatorStyle === "slash" ? "/" : "·"}
      </span>
    );
  }

  return (
    <nav
      {...props}
      aria-label={props["aria-label"] ?? label}
      className={cx(s.nav, className)}
      data-variant={variant}
      data-underline={underline}
      data-size={size}
    >
      <ol>
        {visible.map((item, index) => (
          <li key={index}>
            {index > 0 && divider}
            {item === null ? (
              <CollapsedItems items={omitted} mode={collapseMode} size={size} />
            ) : (
              <Crumb item={item} current={index === visible.length - 1} />
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
