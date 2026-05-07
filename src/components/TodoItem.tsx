import type { Todo } from "../types/Todo"

type Props = {
  todo: Todo
  onDelete: (id: number) => void
  onToggle: (id: number) => void
}

export default function TodoItem({ todo, onDelete, onToggle }: Props) {
  return (
    <div style={{ display: "flex", gap: "10px", marginBottom: "8px" }}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />

      <span
        style={{
          textDecoration: todo.completed ? "line-through" : "none",
        }}
      >
        {todo.title}
      </span>

      <button onClick={() => onDelete(todo.id)}>Delete</button>
    </div>
  )
}
