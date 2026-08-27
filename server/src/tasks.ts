import { randomUUID } from "node:crypto";

export interface Task {
  id: string;
  title: string;
  done: boolean;
  createdAt: string;
}

/**
 * In-memory task store. Kept intentionally simple so the app runs with zero
 * external dependencies (no database) while still exercising a real
 * create/read/update/delete flow end to end.
 */
export class TaskStore {
  private tasks = new Map<string, Task>();

  list(): Task[] {
    return [...this.tasks.values()].sort((a, b) =>
      a.createdAt < b.createdAt ? 1 : -1,
    );
  }

  add(title: string): Task {
    const trimmed = title.trim();
    if (!trimmed) {
      throw new Error("Title must not be empty");
    }
    const task: Task = {
      id: randomUUID(),
      title: trimmed,
      done: false,
      createdAt: new Date().toISOString(),
    };
    this.tasks.set(task.id, task);
    return task;
  }

  toggle(id: string): Task | undefined {
    const task = this.tasks.get(id);
    if (!task) return undefined;
    task.done = !task.done;
    return task;
  }

  remove(id: string): boolean {
    return this.tasks.delete(id);
  }

  seed(titles: string[]): void {
    for (const title of titles) this.add(title);
  }
}
