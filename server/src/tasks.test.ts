import assert from "node:assert/strict";
import { test } from "node:test";
import { TaskStore } from "./tasks.js";

test("adds and lists tasks newest first", () => {
  const store = new TaskStore();
  const a = store.add("first");
  const b = store.add("second");
  const list = store.list();
  assert.equal(list.length, 2);
  assert.equal(list[0].id, b.id);
  assert.equal(list[1].id, a.id);
  assert.equal(a.done, false);
});

test("rejects empty titles", () => {
  const store = new TaskStore();
  assert.throws(() => store.add("   "), /Title must not be empty/);
});

test("toggles and removes tasks", () => {
  const store = new TaskStore();
  const task = store.add("toggle me");
  assert.equal(store.toggle(task.id)?.done, true);
  assert.equal(store.toggle(task.id)?.done, false);
  assert.equal(store.remove(task.id), true);
  assert.equal(store.remove(task.id), false);
  assert.equal(store.toggle("missing"), undefined);
});
