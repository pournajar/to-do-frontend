import axiosClient from "./axiosClient"
import type { Todo } from "../types/Todo"

const todosApi = {
  getAll: () => axiosClient.get<Todo[]>("todos/"),

  create: (title: string) =>
    axiosClient.post<Todo>("todos/", { title }),

  delete: (id: number) =>
    axiosClient.delete(`todos/${id}/`),

  toggle: (id: number, completed: boolean) =>
    axiosClient.patch<Todo>(`todos/${id}/`, { completed }),
}

export default todosApi
