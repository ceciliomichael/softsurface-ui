"use client";
import { useEffect, useState } from "react";

type Drafts<K extends string> = Partial<Record<K, string>>;
export function usePlaygroundDraft<K extends string>(
  namespace: string,
  presets: Record<K, string>,
  initial: K,
  legacyNamespace?: string,
) {
  const [preset, setPreset] = useState<K>(initial);
  const [drafts, setDrafts] = useState<Drafts<K>>({});
  const [ready, setReady] = useState(false);
  const storageKey = "softsurface-workspace-" + namespace;
  useEffect(() => {
    try {
      const raw =
        localStorage.getItem(storageKey) ??
        (legacyNamespace
          ? localStorage.getItem("softsurface-workspace-" + legacyNamespace)
          : null);
      if (raw) {
        const saved = JSON.parse(raw);
        if (saved && typeof saved === "object") {
          if (
            typeof saved.preset === "string" &&
            Object.hasOwn(presets, saved.preset)
          )
            setPreset(saved.preset as K);
          const valid: Drafts<K> = {};
          for (const key of Object.keys(presets) as K[]) {
            if (
              typeof saved.drafts?.[key] === "string" &&
              saved.drafts[key].length <= 200000
            )
              valid[key] = saved.drafts[key];
          }
          setDrafts(valid);
        }
      }
    } catch {}
    setReady(true);
  }, [storageKey, presets, legacyNamespace]);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify({ preset, drafts }));
    } catch {}
  }, [ready, preset, drafts, storageKey]);
  const source = drafts[preset] ?? presets[preset];
  return {
    preset,
    setPreset,
    source,
    setSource: (value: string) =>
      setDrafts((old) => ({ ...old, [preset]: value })),
    reset: () => setDrafts((old) => ({ ...old, [preset]: presets[preset] })),
    dirty: source !== presets[preset],
  };
}
