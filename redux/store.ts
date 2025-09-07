import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import todoSlice from "./slices/todoSlices";

const store = configureStore({
  reducer: {
    auth: authReducer,
    todos: todoSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;

export default store;
