import { toast } from "react-toastify";
///////////////////////////////////////////////////////////////

export const globalErrorHandler = (
  error: any,
  message: string | null = null,
  defaultMessage: string | null = null
): void => {
  if (error?.response?.data?.error) {
    toast.error(error.response.data.error);
  } else if (defaultMessage) {
    toast.error(defaultMessage);
  }

  if (message) {
    console.log(`${message}:`, error);
  } else {
    console.log("Error occurred:", error);
  }
};

export const globalSuccessHandler = (
  data: any,
  defaultMessage: string | null = null
): void => {
  if (data?.message) {
    toast.success(data.message);
  } else if (defaultMessage) {
    toast.success(defaultMessage);
  }
};
