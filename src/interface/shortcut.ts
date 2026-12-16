import { keys } from "../config.ts";

// The operating system's entry in src/config.ts, from navigator.platform.
export function keysFor(platform: string): { undo: string; redo: string } {
  if (/mac|iphone|ipad/i.test(platform)) return keys.mac;
  return /win/i.test(platform) ? keys.windows : keys.linux;
}

// A key press written the way src/config.ts writes it, e.g. "ctrl+shift+z".
export function shortcut(e: Pick<KeyboardEvent, "ctrlKey" | "metaKey" | "altKey" | "shiftKey" | "key">): string {
  return (e.ctrlKey ? "ctrl+" : "") + (e.metaKey ? "meta+" : "") + (e.altKey ? "alt+" : "") +
    (e.shiftKey ? "shift+" : "") + e.key.toLowerCase();
}
