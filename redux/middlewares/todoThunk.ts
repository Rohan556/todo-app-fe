import callAPI, { HttpMethod } from "@/utils/axiosInstance";
import { createAsyncThunk } from "@reduxjs/toolkit";

const getTodos = createAsyncThunk("todo/fetchAllTodos", async () => {
  console.log("In thunk");
  console.log("Calling API");
  const response = await callAPI(HttpMethod.GET, "/todo");
  console.log({ response });
  return response;
});

export { getTodos };
