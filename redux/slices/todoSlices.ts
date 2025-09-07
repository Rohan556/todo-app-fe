import { createSlice } from "@reduxjs/toolkit";
import { getTodos } from "../middlewares/todoThunk";

const todoSlice = createSlice({
  name: "todo",
  initialState: {
    todos: [] as { id: number; title: string; completed: boolean }[],
    loading: false,
    error: null as string | null,
  },
  reducers: {},
  extraReducers: (builder: any) => {
    builder
      .addCase(getTodos.pending, (state: any) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getTodos.fulfilled, (state: any, action: any) => {
        state.loading = false;
        state.todos = action.payload;
      })
      .addCase(getTodos.rejected, (state: any, action: any) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch todos";
      });
  },
});

export default todoSlice.reducer;
