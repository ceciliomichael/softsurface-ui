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
}
export function Drawer({
  open,
  onClose,
  title,
  children,
  side = "right",
}: DrawerProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={title}
      className={s.drawer + " " + s[side]}
    >
      {children}
    </Dialog>
  );
}
