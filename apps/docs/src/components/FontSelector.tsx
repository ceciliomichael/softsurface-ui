"use client";
import { useState } from "react";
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
          const style = document.documentElement.style;
          if (font.family) style.setProperty("--ss-font", font.family);
          else style.removeProperty("--ss-font");
        }}
      />
    </div>
  );
}
