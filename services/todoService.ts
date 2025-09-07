import callAPI, { HttpMethod } from "@/utils/axiosInstance";

function useTodoService() {
  async function addTodos(title: string) {
    await callAPI(HttpMethod.POST, "/todo", {
      title,
    });
  }

  async function updateTodo({
    id,
    title,
    completed,
  }: {
    id: number;
    title?: string;
    completed?: boolean;
  }) {
    await callAPI(HttpMethod.PUT, `/todo`, {
      id,
      ...(title && { title }),
      ...(completed !== undefined && { completed }),
    });
  }

  async function deleteTodos({ id }: { id: number[] }) {
    await callAPI(HttpMethod.DELETE, `/todo`, { id });
  }

  return {
    addTodos,
    updateTodo,
    deleteTodos,
  };
}
export default useTodoService;
