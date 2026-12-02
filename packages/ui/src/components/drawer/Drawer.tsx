"use client";
import type { ReactNode } from "react";
import { Dialog } from "../dialog/Dialog";
import s from "./Drawer.module.css";
export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  side?: "left" | "right";
  actions?: ReactNode;
  actionsAlign?: "start" | "center" | "end";
  busy?: boolean;
}
export function Drawer({
  open,
  onClose,
  title,
  children,
  side = "right",
  actions,
  actionsAlign,
  busy,
}: DrawerProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={title}
      hideClose
      closeOnBackdrop
      actions={actions}
      actionsAlign={actionsAlign}
      busy={busy}
      className={s.drawer + " " + s[side]}
    >
      {children}
    </Dialog>
  );
}
