import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
import { AUTH_PAGE_URLS } from "@/constants/pageUrls";
import { globalErrorHandler } from "@/helpers/responseHelper";
import AuthService from "@/services/AuthService";

interface ErrorResponse {
  success: boolean;
  error?: string;
  data?: any;
}

interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BACKEND_URL as string,
  withCredentials: true,
});

axiosInstance.interceptors.request.use(
  (request: CustomAxiosRequestConfig) => {
    return request;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (response) => response, // Directly return successful responses.
  async (error: AxiosError) => {
    console.error("Request error:", error);

    const originalRequest = error.config as CustomAxiosRequestConfig;
    if (
      (error.response?.status === 401 || error.response?.status === 403) &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true; // Mark the request as retried to avoid infinite loops.
      try {
        await AuthService.refreshTokens(); // Refresh token
        // Retry the original request after refreshing token
        return axiosInstance(originalRequest);
      } catch (refreshError) {
        // Handle refresh errors
        globalErrorHandler(
          refreshError as ErrorResponse,
          "Token refresh failed",
          "Session Expired"
        );

        // Clear all stored data
        localStorage.clear();
        sessionStorage.clear();

        // Redirect to login page
        window.location.href = AUTH_PAGE_URLS.SIGN_IN;

        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
