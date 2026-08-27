import cors from "cors";
import express from "express";
import { TaskStore } from "./tasks.js";

const app = express();
const port = Number(process.env.PORT ?? 3001);

app.use(cors());
app.use(express.json());

const store = new TaskStore();
store.seed(["Welcome to TaskFlow", "Try adding a task below"]);

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

app.get("/api/tasks", (_req, res) => {
  res.json(store.list());
});

app.post("/api/tasks", (req, res) => {
  const title = typeof req.body?.title === "string" ? req.body.title : "";
  try {
    const task = store.add(title);
    res.status(201).json(task);
  } catch {
    res.status(400).json({ error: "Title must not be empty" });
  }
});

app.patch("/api/tasks/:id", (req, res) => {
  const task = store.toggle(req.params.id);
  if (!task) {
    res.status(404).json({ error: "Task not found" });
    return;
  }
  res.json(task);
});

app.delete("/api/tasks/:id", (req, res) => {
  const removed = store.remove(req.params.id);
  if (!removed) {
    res.status(404).json({ error: "Task not found" });
    return;
  }
  res.status(204).end();
});

app.listen(port, () => {
  console.log(`TaskFlow API listening on http://localhost:${port}`);
});
