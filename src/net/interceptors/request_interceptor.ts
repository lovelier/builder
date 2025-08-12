import { RequestInterceptorFunction } from "axios-retrofit";

export const CORSInterceptor: RequestInterceptorFunction = (config) => {
  console.log("Before sending request to server.");
  config.withCredentials = false; // Enable CORS with credentials
  return config;
};
