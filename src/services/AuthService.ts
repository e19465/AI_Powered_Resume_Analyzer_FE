import axios from "axios";
import axiosInstance from "../interceptors/jwtInterceptor";
///////////////////////////////////////////////////////////////

class AuthService {
  // The logout method
  async logout() {
    try {
      const response = await axiosInstance.post("/user-auth/logout/");
      return response.data;
    } catch (err) {
      console.error("Error in logout: ", err);
      throw err;
    }
  }

  // refresh tokens
  async refreshTokens() {
    try {
      console.log("Refreshing tokens...");
      await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user-auth/jwt/refresh/`,
        null,
        {
          withCredentials: true, // Ensure cookies are included in the refresh request.
        }
      );
    } catch (err) {
      console.error("Error in refreshTokens: ", err);
      throw err;
    }
  }
}

const authService = new AuthService();
export default authService;
