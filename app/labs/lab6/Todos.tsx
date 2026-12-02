"use client";
import { useEffect, useState } from "react";
import axios from "axios";
const TODOS_API = `${process.env.NEXT_PUBLIC_HTTP_SERVER}/api/lab6/todos`;
type Todo = { _id: string; title: string; completed: boolean };
export default function Todos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const [selected, setSelected] = useState<Todo | null>(null);
  const findAll = async () => setTodos((await axios.get(TODOS_API)).data);
  const findCompleted = async () => setTodos((await axios.get(`${TODOS_API}?completed=true`)).data);
  const findById = async (id: string) => setSelected((await axios.get(`${TODOS_API}/${id}`)).data);
  const create = async () => {
    await axios.post(TODOS_API, { title: title || "New Todo" });
    setTitle("");
    await findAll();
  };
  const toggle = async (todo: Todo) => {
    await axios.put(`${TODOS_API}/${todo._id}`, { completed: !todo.completed });
    await findAll();
  };
  const remove = async (id: string) => {
    await axios.delete(`${TODOS_API}/${id}`);
    if (selected?._id === id) setSelected(null);
    await findAll();
  };
  useEffect(() => { void findAll(); }, []);
  return (
    <div id="wd-lab6-todos" className="my-4 rounded border border-neutral-300 p-4">
      <h3 className="text-lg font-semibold">Lab 6 todos (Mongoose CRUD)</h3>
      <div className="my-2 flex flex-wrap gap-2">
        <button id="wd-lab6-find-all" type="button" onClick={() => void findAll()}
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white">Find all</button>
        <button id="wd-lab6-find-completed" type="button" onClick={() => void findCompleted()}
          className="rounded bg-green-600 px-3 py-1.5 text-sm text-white">Find completed</button>
        <input id="wd-lab6-todo-title" value={title} onChange={(e) => setTitle(e.target.value)}
          placeholder="New todo title" className="rounded border border-neutral-300 px-2 py-1 text-sm" />
        <button id="wd-lab6-create" type="button" onClick={() => void create()}
          className="rounded bg-red-600 px-3 py-1.5 text-sm text-white">Create</button>
      </div>
      <ul id="wd-lab6-todo-list" className="divide-y divide-neutral-200">
        {todos.map((todo) => (
          <li key={todo._id} className="flex items-center gap-2 py-1.5">
            <input type="checkbox" checked={todo.completed} onChange={() => void toggle(todo)}
              className="wd-lab6-todo-completed" />
                        <span onClick={() => void findById(todo._id)}
              style={{ textDecoration: todo.completed ? "line-through" : "none" }}
              className={`wd-lab6-todo-title cursor-pointer ${todo.completed ? "text-neutral-500" : ""}`}>
              {todo.title}
            </span>
            <button type="button" onClick={() => void remove(todo._id)}
              className="wd-lab6-todo-delete ms-auto rounded bg-neutral-200 px-2 py-0.5 text-xs">Delete</button>
          </li>
        ))}
      </ul>
      {selected && (
        <p id="wd-lab6-todo-selected" className="mt-2 text-sm text-neutral-600">
          Found by id: {selected._id}, &quot;{selected.title}&quot;, {selected.completed ? "completed" : "not completed"}
        </p>
      )}
    </div>
  );
}