"use client";
import { useEffect, useState } from "react";
import { IconButton, Button, Popover } from "../../../../../packages/ui/src";
import {
  LuLayers,
  LuMenu,
  LuMoon,
  LuSun,
  LuSearch,
  LuGithub,
  LuSettings2,
} from "react-icons/lu";
import { FontSelector } from "../FontSelector";
import { destinations, destinationFor } from "../navigation";
import s from "./DocsShell.module.css";

export function DocsHeader({
  page,
  theme,
  onTheme,
  onSearch,
  onMenu,
}: {
  page: string;
  theme: "light" | "dark";
  onTheme: () => void;
  onSearch: () => void;
  onMenu: () => void;
}) {
  const destination = destinationFor(page);
  const [shortcut, setShortcut] = useState("Ctrl K");
  useEffect(() => {
    if (/Mac|iPhone|iPad/i.test(navigator.platform)) setShortcut("⌘ K");
  }, []);
  return (
    <header className={s.header}>
      <div className={s.brand}>
        <IconButton
          className={s.mobileMenu}
          variant="ghost"
          label="Toggle navigation"
          onClick={onMenu}
        >
          <LuMenu />
        </IconButton>
        <a href="#introduction" className={s.brandLink}>
          <LuLayers size={22} />
          <strong>
            SoftSurface<span>UI</span>
          </strong>
        </a>
      </div>
      <nav className={s.primaryNav} aria-label="Primary navigation">
        {destinations.map((item) => (
          <a
            key={item.id}
            href={"#" + item.id}
            aria-current={destination === item.id ? "page" : undefined}
          >
            {item.name}
          </a>
        ))}
      </nav>
      <div className={s.actions}>
        <Button
          className={s.searchButton}
          variant="secondary"
          leadingIcon={<LuSearch />}
          onClick={onSearch}
        >
          Search <kbd>{shortcut}</kbd>
        </Button>
        <IconButton
          className={s.mobileSearch}
          variant="ghost"
          label="Search documentation"
          onClick={onSearch}
        >
          <LuSearch />
        </IconButton>
        <a
          className={s.github}
          aria-label="GitHub repository"
          href="https://github.com/ceciliomichael/softsurface-ui"
          target="_blank"
          rel="noreferrer"
        >
          <LuGithub size={18} />
        </a>
        <Popover
          label="Appearance"
          iconOnly
          triggerContent={<LuSettings2 />}
          align="end"
          triggerProps={{ variant: "ghost" }}
        >
          <div className={s.appearance}>
            <strong>Preview font</strong>
            <FontSelector />
          </div>
        </Popover>
        <IconButton
          label="Toggle color theme"
          variant="ghost"
          onClick={onTheme}
        >
          {theme === "light" ? <LuMoon /> : <LuSun />}
        </IconButton>
      </div>
    </header>
  );
}
