import { ResponseInterceptorFunction } from "axios-retrofit";

export const ResponseInterceptor: ResponseInterceptorFunction = (response) => {
  console.log("After receiving response from server.");
  return response;
};
