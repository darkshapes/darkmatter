import { test } from "node:test";
import { strictEqual } from "node:assert";
import { keysFor, shortcut } from "../src/interface/shortcut.ts";

const press = (key: string, held: object = {}) =>
  shortcut({ ctrlKey: false, metaKey: false, altKey: false, shiftKey: false, key, ...held });

test("each operating system gets its standard undo and redo keys", () => {
  strictEqual(press("z", { ctrlKey: true }), keysFor("Win32").undo);
  strictEqual(press("y", { ctrlKey: true }), keysFor("Win32").redo);
  strictEqual(press("z", { metaKey: true }), keysFor("MacIntel").undo);
  strictEqual(press("Z", { metaKey: true, shiftKey: true }), keysFor("MacIntel").redo);
  strictEqual(press("z", { ctrlKey: true }), keysFor("Linux x86_64").undo);
  strictEqual(press("Z", { ctrlKey: true, shiftKey: true }), keysFor("Linux x86_64").redo);
});

test("a plain or differently modified key is not undo", () => {
  strictEqual(press("z") === keysFor("Win32").undo, false);
  strictEqual(press("z", { ctrlKey: true, altKey: true }) === keysFor("Win32").undo, false);
  strictEqual(press("z", { ctrlKey: true }) === keysFor("MacIntel").undo, false);
});
