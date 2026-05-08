import { useEffect, useState } from "react";
import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";
import todosApi from "../api/todosApi";
import type { Todo } from "../types/Todo";

/*
test data if you don't have the backend
const initialTodos: Todo[] = [
  { id: 1, title: "Learn React", completed: false },
  { id: 2, title: "Build Django API", completed: true },
  { id: 3, title: "Connect frontend to backend", completed: false },
];
*/

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    loadTodos();
  }, []);

  async function loadTodos() {
    try {
      const response = await todosApi.getAll();
      setTodos(response.data);
    } catch (error) {
      console.error("Failed to fetch todos:", error);
    }
  }

  async function addTodo(title: string) {
    try {
      const response = await todosApi.create({ title });
      setTodos((prev) => [response.data, ...prev]);
    } catch (error) {
      console.error("Failed to create todo:", error);
    }
  }

  async function deleteTodo(id: number) {
    try {
      await todosApi.delete(id);
      setTodos((prev) => prev.filter((todo) => todo.id !== id));
    } catch (error) {
      console.error("Failed to delete todo:", error);
    }
  }

  async function toggleTodo(id: number) {
    const target = todos.find((todo) => todo.id === id);
    if (!target) return;

    try {
      const response = await todosApi.toggle(id, {
        completed: !target.completed,
      });

      setTodos((prev) =>
        prev.map((todo) => (todo.id === id ? response.data : todo))
      );
    } catch (error) {
      console.error("Failed to toggle todo:", error);
    }
  }

function addTodo(title: string) {
    const newTodo: Todo = {
      id: Date.now(),
      title,
      completed: false,
    };

    setTodos((prev) => [newTodo, ...prev]);
  }

  function deleteTodo(id: number) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  function toggleTodo(id: number) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  }
  return (
    <div style={{ width: "350px", margin: "40px auto" }}>
      <h1>Todo App</h1>
      <TodoForm onAdd={addTodo} />
      <TodoList todos={todos} onDelete={deleteTodo} onToggle={toggleTodo} />
    </div>
  );
}
