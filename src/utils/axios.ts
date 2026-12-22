import axios from "axios";
import { BASE_API } from "./env";
import { BASE_PATH } from "./const";
import { clearStoredToken } from "./session";

const LOGIN_PATH = "/auth/cunex";

const Axios = axios.create({
  baseURL: BASE_API,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

let redirectingToLanding = false;

// Response interceptor
Axios.interceptors.response.use(
  response => response,
  error => {
    const isSessionExpired =
      error?.response?.status === 401 && error?.config?.url !== LOGIN_PATH;

    if (
      isSessionExpired &&
      typeof window !== "undefined" &&
      !redirectingToLanding
    ) {
      redirectingToLanding = true;
      clearStoredToken();
      window.location.replace(`${BASE_PATH}/landing`);
    }

    if (error?.response) {
      return Promise.reject(
        error.response.data ?? { status: error.response.status }
      );
    }

    return Promise.reject({
      name: error?.name,
      code: error?.code,
      message: error?.message,
    });
  }
);

export default Axios;
