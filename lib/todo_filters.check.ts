// اجرا: npx tsx lib/todo_filters.check.ts
import assert from "node:assert";
import {filterByView} from "./todo_filters";
import type {TodoType} from "../types/todo_types";

const todo = (id: string, dueDate: string, completed = false) => ({id, dueDate, completed}) as TodoType;
const list = [todo("old", "2026-01-01"), todo("oldDone", "2026-01-01", true), todo("now", "2026-06-01"),
    todo("next", "2026-12-01"), todo("none", "")];
const ids = (view: Parameters<typeof filterByView>[1]) => filterByView(list, view, "2026-06-01").map(t => t.id);

assert.deepStrictEqual(ids("overdue"), ["old"]);
assert.deepStrictEqual(ids("today"), ["now"]);
assert.deepStrictEqual(ids("upcoming"), ["next"]);
assert.deepStrictEqual(ids("completed"), ["oldDone"]);
assert.strictEqual(ids("all").length, 5);
console.log("ok");
