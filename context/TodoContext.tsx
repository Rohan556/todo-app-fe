// context/TodoContext.tsx
import { createContext, useContext, useState } from "react";

const TodoContext = createContext<any>(null);

export const TodoProvider = ({ children }: { children: React.ReactNode }) => {
  const [openModal, setOpenModal] = useState(false);

  return (
    <TodoContext.Provider value={{ openModal, setOpenModal }}>
      {children}
    </TodoContext.Provider>
  );
};

export const useTodo = () => useContext(TodoContext);
