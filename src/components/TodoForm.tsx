import { useState } from "react"

type Props = {
  onAdd: (title: string) => void
}

export default function TodoForm({ onAdd }: Props) {
  const [title, setTitle] = useState<string>("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!title.trim()) return

    onAdd(title)
    setTitle("")
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "16px" }}>
      <input
        type="text"
        placeholder="New todo..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button type="submit">Add</button>
    </form>
  )
}
