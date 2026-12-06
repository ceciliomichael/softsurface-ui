"use client";
import { useEffect, useState } from "react";
import { Select } from "../../../../packages/ui/src";

const fonts = [
  { value: "system", label: "System UI", family: "" },
  {
    value: "geist",
    label: "Geist",
    family: "var(--font-geist-sans), sans-serif",
  },
  { value: "inter", label: "Inter", family: "var(--font-inter), sans-serif" },
  { value: "segoe", label: "Segoe UI", family: '"Segoe UI", sans-serif' },
  { value: "arial", label: "Arial", family: "Arial, sans-serif" },
];

export function FontSelector() {
  const [value, setValue] = useState("system");
  useEffect(() => {
    try {
      const saved = localStorage.getItem("softsurface-font");
      const font = fonts.find((option) => option.value === saved);
      if (font) {
        setValue(font.value);
        if (font.family)
          document.documentElement.style.setProperty("--ss-font", font.family);
        else document.documentElement.style.removeProperty("--ss-font");
      }
    } catch {}
  }, []);
  return (
    <div className="font-selector">
      <Select
        label="Preview font"
        size="sm"
        options={fonts}
        value={value}
        onValueChange={(next) => {
          const font = fonts.find((option) => option.value === next);
          if (!font) return;
          setValue(next);
          try {
            localStorage.setItem("softsurface-font", next);
          } catch {}
          const style = document.documentElement.style;
          if (font.family) style.setProperty("--ss-font", font.family);
          else style.removeProperty("--ss-font");
        }}
      />
    </div>
  );
}
