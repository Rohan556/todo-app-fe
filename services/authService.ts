import { setToken } from "@/redux/slices/authSlice";
import callAPI, { HttpMethod } from "@/utils/axiosInstance";
import { useDispatch } from "react-redux";

const useAuthService = () => {
  const dispatch = useDispatch();
  const login = async ({
    email,
    password,
  }: {
    email: string;
    password: string;
  }) => {
    const res = await callAPI(HttpMethod.POST, "/login", {
      email,
      password,
    });

    dispatch(setToken(res));

    console.log({ res });
    return res;
  };

  return { login };
};
export default useAuthService;
