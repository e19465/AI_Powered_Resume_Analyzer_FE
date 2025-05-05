import { toast } from "react-toastify";
///////////////////////////////////////////////////////////////

interface ErrorResponse {
  success: boolean;
  error?: string;
  data?: any;
}

/**
 * React hook for handling global response messages and errors
 * @returns Object containing error and success handler functions
 */
export const useResponseHandler = () => {
  /**
   * Displays error messages via toast notifications and logs errors to console
   * @param error - The Axios error object containing response data
   * @param message - Optional custom message to log with the error
   * @param defaultMessage - Optional fallback error message to display if no error message in response
   */
  const handleError = (
    error: ErrorResponse | null,
    message: string | null = null,
    defaultMessage: string | null = null
  ): void => {
    if (error?.error) {
      toast.error(error.error);
    } else if (defaultMessage) {
      toast.error(defaultMessage);
    }

    if (message) {
      console.log(`${message}:`, error);
    } else {
      console.log("Error occurred:", error);
    }
  };

  /**
   * Displays success messages via toast notifications
   * @param data - Response data object that may contain a success message
   * @param defaultMessage - Optional fallback success message to display if no message in response data
   */
  const handleSuccess = (
    data: { message?: string } | null,
    defaultMessage: string | null = null
  ): void => {
    if (data?.message) {
      toast.success(data.message);
    } else if (defaultMessage) {
      toast.success(defaultMessage);
    }
  };

  return {
    handleError,
    handleSuccess,
  };
};
