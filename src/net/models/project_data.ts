export interface Project {
  id: string;
  name: string;
  description: string;
  folder: string;
  owner_id: string;
  editor_type: string;
  document_id: string;
  settings: object;
  archived_at: number;
  created_at: number;
  updated_at: number;
  trashed_at: number;
}

export interface GetProjectsReq {
  folder: string;
}

export interface GetProjectsResp {
  projects: Project[];
}

export interface CreateProjectReq {
  editor_type: string;
  folder_id: string;
  team_id: string;
}

export interface CreateProjectResp {
  project: Project;
}

export interface UpdateProjectReq {
  id: string;
  name: string;
  description: string;
  settings: object;
}

export interface UpdateProjectResp {
  project: Project;
}

export interface DeleteProjectReq {
  id: string;
}

export interface DeleteProjectResp {}

export interface ArchiveProjectReq {
  id: string;
}

export interface ArchiveProjectResp {
  project: Project;
}

export interface UnarchiveProjectReq {
  id: string;
}

export interface UnarchiveProjectResp {
  project: Project;
}

export interface RestoreProjectReq {
  id: string;
}

export interface RestoreProjectResp {
  project: Project;
}

export interface TrashProjectReq {
  id: string;
}

export interface TrashProjectResp {
  project: Project;
}
