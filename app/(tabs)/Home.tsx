import TodoAnimation from "@/components/animation/TodoAnimation";
import ButtonComponent from "@/components/common/Button";
import ModalComponent from "@/components/common/Modal";
import TextInputComponent from "@/components/common/TextInput";
import TodoCard from "@/components/todos/TodoCard";
import { useTodo } from "@/context/TodoContext";
import { useAppDispatch } from "@/hooks/use-dispatch";
import { getTodos } from "@/redux/middlewares/todoThunk";
import useTodoService from "@/services/todoService";
import React, { useEffect, useMemo, useRef } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { useSelector } from "react-redux";

function Home() {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const todos = useSelector((state: any) => state.todos.todos) ?? [];
  const dispatch = useAppDispatch();
  const { openModal, setOpenModal } = useTodo();
  const [title, setTitle] = React.useState("");
  const { addTodos, updateTodo, deleteTodos } = useTodoService();
  const taskIdRef = useRef<number | null>(null);

  useEffect(() => {
    console.log("Fetching todos...");
    dispatch(getTodos());
  }, []);

  const todoTasks = useMemo(() => {
    const tasks = [...todos].sort((a: any, b: any) => {
      if (a.completed === b.completed) return 0;
      return a.completed ? 1 : -1;
    });

    return tasks;
  }, [todos]);

  return (
    <>
      <ModalComponent
        visible={openModal}
        closeModal={() => setOpenModal(false)}
      >
        <TextInputComponent
          handleInputChange={(text) => setTitle(text)}
          name="Title"
          value={title}
          placeholder="Enter the title here"
        />
        <ButtonComponent
          title="Add Task"
          handleButtonClick={async () => {
            if (taskIdRef.current) {
              await updateTodo({
                id: taskIdRef.current,
                title,
              });

              taskIdRef.current = null;
            } else {
              await addTodos(title);
            }
            setOpenModal(false);
            setTitle("");
            dispatch(getTodos());
          }}
        />
      </ModalComponent>
      <ScrollView style={styles.container}>
        <View style={styles.content}>
          {todoTasks.map((todo: any, index: number) => (
            <TodoAnimation key={todo.id} index={index} speed="slow">
              <TodoCard
                title={todo.title}
                completed={todo.completed}
                handleOpenModal={() => {
                  setOpenModal(true);
                  taskIdRef.current = todo.id;
                  setTitle(todo.title);
                }}
                handleMarkCompleteOrIncomplete={async () => {
                  await updateTodo({ id: todo.id, completed: !todo.completed });
                  dispatch(getTodos());
                }}
                handleDeleteTask={async () => {
                  await deleteTodos({ id: [todo.id] });
                  dispatch(getTodos());
                }}
              />
            </TodoAnimation>
          ))}
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  content: {
    paddingVertical: 10,
  },
});

export default Home;
