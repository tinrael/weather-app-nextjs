import axios from "axios";

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_URL,
  withCredentials: true,
});

axiosInstance.interceptors.request.use((internalAxiosRequestConfig) => {
  const accessToken = localStorage.getItem("accessToken");
  if (accessToken) {
    internalAxiosRequestConfig.headers.Authorization = `Bearer ${localStorage.getItem("accessToken")}`;
  }
  return internalAxiosRequestConfig;
});

axiosInstance.interceptors.response.use(
  (axiosResponse) => {
    return axiosResponse;
  },
  async (error) => {
    const request = error.config;
    if (
      error.response.status === 401 &&
      error.config &&
      !error.config._isRetry
    ) {
      request._isRetry = true;
      if (!localStorage.getItem("accessToken")) {
        return;
      }
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BASE_URL}/auth/refresh`,
        {},
        { withCredentials: true },
      );
      localStorage.setItem("accessToken", response.data.accessToken);
      return axiosInstance.request(request);
    }
    throw error;
  },
);

export default axiosInstance;
