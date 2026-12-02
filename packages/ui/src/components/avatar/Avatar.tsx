"use client";
import { useState } from "react";
import s from "./Avatar.module.css";
export interface AvatarProps {
  name: string;
  src?: string;
  size?: "sm" | "md" | "lg";
}
export function Avatar({ name, src, size = "md" }: AvatarProps) {
  const [failed, setFailed] = useState<string>();
  const initials =
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => Array.from(part)[0]?.toUpperCase())
      .join("") || "?";
  return (
    <span role="img" aria-label={name} className={s.avatar + " " + s[size]}>
      {src && failed !== src ? (
        <img src={src} alt="" onError={() => setFailed(src)} />
      ) : (
        initials
      )}
    </span>
  );
}
