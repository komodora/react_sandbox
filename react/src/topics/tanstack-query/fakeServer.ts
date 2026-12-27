import { useSyncExternalStore } from "react";

export type Todo = { id: number; title: string };

const todos: Todo[] = [
  { id: 1, title: "牛乳を買う" },
  { id: 2, title: "部屋を片付ける" },
];

// --- 届いたリクエストの記録（画面に出すため） ---

export type RequestLogEntry = { id: number; text: string };

let requestLog: RequestLogEntry[] = [];
let nextLogId = 1;
const listeners = new Set<() => void>();

function record(request: string) {
  const entry = { id: nextLogId++, text: `${new Date().toLocaleTimeString()} ${request}` };
  requestLog = [entry, ...requestLog].slice(0, 6);
  for (const listener of listeners) {
    listener();
  }
}

export function useRequestLog() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => requestLog,
  );
}

function wait(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

// --- API ---

export async function fetchTodos(): Promise<Todo[]> {
  record("GET /todos");
  await wait(800);
  return [...todos];
}

export async function fetchTodo(id: number): Promise<Todo> {
  record(`GET /todos/${id}`);
  await wait(800);
  const todo = todos.find((t) => t.id === id);
  if (!todo) {
    throw new Error(`id ${id} のタスクは見つからない`);
  }
  return todo;
}

/** タイトルに「失敗」を含むと、保存に失敗したことにする */
export async function createTodo(title: string): Promise<Todo> {
  record(`POST /todos "${title}"`);
  await wait(1000);
  if (title.includes("失敗")) {
    throw new Error("保存に失敗した");
  }
  const todo = { id: Math.max(0, ...todos.map((t) => t.id)) + 1, title };
  todos.push(todo);
  return todo;
}

export type Page = { items: string[]; nextCursor: number | null };

export async function fetchPage(cursor: number): Promise<Page> {
  record(`GET /items?cursor=${cursor}`);
  await wait(600);
  const items = Array.from({ length: 5 }, (_, i) => `記事 ${cursor + i + 1}`);
  const nextCursor = cursor + 5 < 20 ? cursor + 5 : null;
  return { items, nextCursor };
}
