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
  Query,
  PUT,
  DELETE,
} from "axios-retrofit";

import { AuthReq, AuthResp } from "./models/auth_data";
import { CORSInterceptor } from "./interceptors/request_interceptor";
import { ResponseInterceptor } from "./interceptors/response_interceptor";
import {
  CreateProjectReq,
  CreateProjectResp,
  GetProjectsReq,
  GetProjectsResp,
  UpdateProjectReq,
  UpdateProjectResp,
  DeleteProjectReq,
  DeleteProjectResp,
  ArchiveProjectReq,
  ArchiveProjectResp,
  UnarchiveProjectReq,
  UnarchiveProjectResp,
  RestoreProjectReq,
  RestoreProjectResp,
  TrashProjectReq,
  TrashProjectResp,
} from "./models/project_data";

const ENDPOINT = "http://localhost:8000";

@BasePath("/v1")
class APIService extends BaseService {
  @POST("/passport/login")
  async login(@Body body: AuthReq): Promise<Response<AuthResp>> {
    return <Response<AuthResp>>{};
  }

  @GET("/projects/list/{folder}")
  async getProjects(
    @Path("folder") folder: string
  ): Promise<Response<GetProjectsResp>> {
    return <Response<GetProjectsResp>>{};
  }

  @POST("/projects/create")
  async createProject(
    @Body body: CreateProjectReq
  ): Promise<Response<CreateProjectResp>> {
    return <Response<CreateProjectResp>>{};
  }

  @PUT("/projects/{id}")
  async updateProject(
    @Path("id") id: string
  ): Promise<Response<UpdateProjectResp>> {
    return <Response<UpdateProjectResp>>{};
  }

  @DELETE("/projects/{id}")
  async deleteProject(
    @Path("id") id: string
  ): Promise<Response<DeleteProjectResp>> {
    return <Response<DeleteProjectResp>>{};
  }

  @POST("/projects/archive/{id}")
  async archiveProject(
    @Path("id") id: string
  ): Promise<Response<ArchiveProjectResp>> {
    return <Response<ArchiveProjectResp>>{};
  }

  @POST("/projects/unarchive/{id}")
  async unarchiveProject(
    @Path("id") id: string
  ): Promise<Response<UnarchiveProjectResp>> {
    return <Response<UnarchiveProjectResp>>{};
  }

  @POST("/projects/restore/{id}")
  async restoreProject(
    @Path("id") id: string
  ): Promise<Response<RestoreProjectResp>> {
    return <Response<RestoreProjectResp>>{};
  }

  @POST("/projects/trash/{id}")
  async trashProject(
    @Path("id") id: string
  ): Promise<Response<TrashProjectResp>> {
    return <Response<TrashProjectResp>>{};
  }
}

const apiService = new ServiceBuilder()
  .setEndpoint(ENDPOINT)
  .setStandalone(true)
  .setRequestInterceptors(CORSInterceptor)
  .setResponseInterceptors(ResponseInterceptor)
  .build(APIService);

export default apiService;
