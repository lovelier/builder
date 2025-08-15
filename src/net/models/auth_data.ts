export interface AuthReq {
  login_type:
    | "anonymous"
    | "google"
    | "apple"
    | "facebook"
    | "twitter"
    | "discord";
  device_id: string;
  device_type: string;
  device_info?: string;
  id_token?: string; // For Google, Apple, Facebook, Twitter, Discord
}

export interface AuthResp {
  user_info: {
    user_id: string;
    device_id: string;
  };
  is_new_user: boolean;
  is_new_device: boolean;
  access_token: string;
}
