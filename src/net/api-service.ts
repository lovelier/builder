import { AxiosRequestConfig } from "axios";
import {
  GET,
  POST,
  BasePath,
  Header,
  Path,
  Body,
  BaseService,
  ServiceBuilder,
  Response,
} from "axios-retrofit";

import { AuthReq, AuthResp } from "./models/auth_data";
import { CORSInterceptor } from "./interceptors/request_interceptor";
import { ResponseInterceptor } from "./interceptors/response_interceptor";

const ENDPOINT = "http://localhost:8000";

@BasePath("/v1")
class APIService extends BaseService {
  @POST("/passport/login")
  async login(@Body body: AuthReq): Promise<Response<AuthResp>> {
    return <Response<AuthResp>>{};
  }
}

const apiService = new ServiceBuilder()
  .setEndpoint(ENDPOINT)
  .setStandalone(true)
  .setRequestInterceptors(CORSInterceptor)
  .setResponseInterceptors(ResponseInterceptor)
  .build(APIService);

export default apiService;
