import  axiosClient from "@apis/configs/axiosClient";

export const loginService = async (email: string, password: string) => {
  const response = await axiosClient.post("/auth/login", {
    email,
    password,
  });

  return response.data;
};