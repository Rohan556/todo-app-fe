import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

export enum HttpMethod {
  GET = "GET",
  POST = "POST",
  PUT = "PUT",
  DELETE = "DELETE",
}

async function callAPI(method: HttpMethod, url: string, data?: any) {
  const token = await AsyncStorage.getItem("token");

  console.log("In callAPI");
  console.log({ token });

  try {
    console.log(`${process.env.BACKEND_URL}${url}`);
    const response = await axios.request({
      method,
      url: `https://todo-app-2-uixb.onrender.com${url}`,
      data,
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
    });

    return response.data;
  } catch (err) {
    throw err;
  }
}

export default callAPI;
