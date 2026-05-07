import type { Todo } from "../types/Todo"
import TodoItem from "./TodoItem"

type Props = {
  todos: Todo[]
  onDelete: (id: number) => void
  onToggle: (id: number) => void
}

export default function TodoList({ todos, onDelete, onToggle }: Props) {
  return (
    <div>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </div>
  )
}
