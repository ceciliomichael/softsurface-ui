"use client";
import "../../utilities/focusModality";
import { useId, useRef, type KeyboardEvent, type ReactNode } from "react";
import { cx } from "../../utilities/classes";
import type { ControlSize, RootProps, ValueState } from "../../utilities/types";
import { useControllableState } from "../../utilities/useControllableState";
import s from "./Stepper.module.css";

export interface StepperItem {
  value: string;
  label: string;
  description?: ReactNode;
  icon?: ReactNode;
  disabled?: boolean;
  completed?: boolean;
}

export type StepperState = "active" | "completed" | "pending" | "disabled";

export interface StepperIndicatorContext {
  item: StepperItem;
  index: number;
  number: number;
  state: StepperState;
}

export interface StepperProps
  extends RootProps<"div", "onChange">,
    ValueState<string> {
  items: StepperItem[];
  label?: string;
  orientation?: "horizontal" | "vertical";
  variant?: "default" | "card" | "ghost" | "connected";
  size?: ControlSize;
  clickable?: boolean;
  showConnectors?: boolean;
  completedIcon?: ReactNode;
  renderIndicator?: (context: StepperIndicatorContext) => ReactNode;
}

function Checkmark() {
  return (
    <svg viewBox="0 0 16 16" fill="none" focusable="false">
      <path
        d="m3.5 8 3 3 6-6"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function getStepState(
  item: StepperItem,
  index: number,
  current: number,
): StepperState {
  if (item.disabled) return "disabled";
  if (index === current) return "active";
  if (item.completed ?? (current >= 0 && index < current)) return "completed";
  return "pending";
}

const stateLabels: Record<StepperState, string> = {
  active: "Current step",
  completed: "Completed",
  pending: "Pending",
  disabled: "Unavailable",
};

export function Stepper({
  items,
  label = "Steps",
  value: controlled,
  defaultValue,
  onValueChange,
  orientation = "horizontal",
  variant = "default",
  size = "md",
  clickable = false,
  showConnectors = variant === "default" || variant === "connected",
  completedIcon,
  renderIndicator,
  className,
  ...props
}: StepperProps) {
  const [value, setValue] = useControllableState(
    controlled,
    defaultValue ?? items.find((item) => !item.disabled)?.value ?? "",
    onValueChange,
  );
  const current = items.findIndex(
    (item) => !item.disabled && item.value === value,
  );
  const id = useId();
  const listRef = useRef<HTMLOListElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
      return;
    const direction = listRef.current
      ? getComputedStyle(listRef.current).flexDirection
      : "";
    const vertical = direction
      ? direction === "column"
      : orientation === "vertical";
    const previous = vertical ? "ArrowUp" : "ArrowLeft";
    const next = vertical ? "ArrowDown" : "ArrowRight";
    if (![previous, next, "Home", "End"].includes(event.key)) return;

    event.preventDefault();
    const rtl =
      !vertical && getComputedStyle(event.currentTarget).direction === "rtl";
    let offset = event.key === previous ? -1 : 1;
    let start = index;
    if (event.key === "Home") {
      start = -1;
      offset = 1;
    } else if (event.key === "End") {
      start = items.length;
      offset = -1;
    } else if (rtl) {
      offset = -offset;
    }

    for (let count = 0; count < items.length; count++) {
      const candidate =
        (start + offset * (count + 1) + items.length) % items.length;
      if (!items[candidate].disabled) {
        buttons.current[candidate]?.focus();
        break;
      }
    }
  }

  return (
    <div
      role="group"
      {...props}
      aria-label={
        props["aria-labelledby"] ? undefined : (props["aria-label"] ?? label)
      }
      className={cx(s.root, className)}
      data-orientation={orientation}
      data-variant={variant}
      data-size={size}
      data-connectors={showConnectors}
    >
      <ol ref={listRef} className={s.list} role="list">
        {items.map((item, index) => {
          const state = getStepState(item, index, current);
          const number = index + 1;
          const labelId = id + "-label-" + index;
          const descriptionId = id + "-description-" + index;
          const statusId = id + "-status-" + index;
          const hasDescription =
            item.description != null && item.description !== false;
          let indicator: ReactNode = number;
          if (renderIndicator) {
            indicator = renderIndicator({ item, index, number, state });
          } else if (state === "completed") {
            indicator = completedIcon ?? <Checkmark />;
          } else if (item.icon != null) {
            indicator = item.icon;
          }
          const content = (
            <>
              <span className={s.indicator} aria-hidden="true">
                {indicator}
              </span>
              <span className={s.content}>
                <span id={labelId} className={s.label}>
                  {item.label}
                </span>
                {hasDescription && (
                  <span id={descriptionId} className={s.description}>
                    {item.description}
                  </span>
                )}
                <span id={statusId} className={s.status}>
                  Step {number}. {stateLabels[state]}
                </span>
              </span>
            </>
          );

          return (
            <li
              key={item.value}
              className={s.item}
              data-state={state}
              aria-current={
                !clickable && state === "active" ? "step" : undefined
              }
              aria-disabled={!clickable && item.disabled ? true : undefined}
            >
              {clickable ? (
                <button
                  ref={(element) => {
                    buttons.current[index] = element;
                  }}
                  className={s.step}
                  type="button"
                  aria-current={state === "active" ? "step" : undefined}
                  aria-labelledby={labelId}
                  aria-describedby={
                    hasDescription ? descriptionId + " " + statusId : statusId
                  }
                  disabled={item.disabled}
                  onClick={() => setValue(item.value)}
                  onKeyDown={(event) => navigate(event, index)}
                >
                  {content}
                </button>
              ) : (
                <div className={s.step}>{content}</div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
