import { useEffect, useMemo, useState } from "react";
import { api, type Task } from "./api";

export function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const remaining = useMemo(() => tasks.filter((t) => !t.done).length, [tasks]);

  useEffect(() => {
    api
      .list()
      .then(setTasks)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  async function addTask(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      const task = await api.add(title);
      setTasks((prev) => [task, ...prev]);
      setTitle("");
      setError(null);
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function toggle(id: string) {
    const updated = await api.toggle(id);
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
  }

  async function remove(id: string) {
    await api.remove(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <main className="app">
      <header className="hero">
        <h1>
          Task<span>Flow</span>
        </h1>
        <p>A tiny full-stack app proving the dev environment runs end to end.</p>
      </header>

      <section className="card">
        <form className="composer" onSubmit={addTask}>
          <input
            aria-label="New task title"
            placeholder="What needs doing?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button type="submit">Add task</button>
        </form>

        {error && <p className="error">{error}</p>}

        {loading ? (
          <p className="muted">Loading tasks…</p>
        ) : tasks.length === 0 ? (
          <p className="muted">No tasks yet — add your first one above.</p>
        ) : (
          <ul className="tasks">
            {tasks.map((task) => (
              <li key={task.id} className={task.done ? "done" : ""}>
                <label>
                  <input
                    type="checkbox"
                    checked={task.done}
                    onChange={() => toggle(task.id)}
                  />
                  <span>{task.title}</span>
                </label>
                <button
                  className="remove"
                  aria-label={`Delete ${task.title}`}
                  onClick={() => remove(task.id)}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}

        <footer className="summary">
          {remaining} of {tasks.length} remaining
        </footer>
      </section>
    </main>
  );
}
