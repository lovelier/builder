import { devtools } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";
import { createWithEqualityFn as create } from "zustand/traditional";
import { shallow } from "zustand/shallow";
import apiService from "@/net/api-service";
import useDeviceId, { getDeviceId } from "@/hooks/useDeviceId";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import app from "@/lib/firebase/app";
import useUserStore from "./user";
import { AuthResp } from "@/net/models/auth_data";
import Cookies from "js-cookie";

interface State {
  isAuthenticated: boolean;
  isAnonymousUser: boolean;
  isNewUser?: boolean;
  isNewDevice?: boolean;
  user?: {
    id: string;
    deviceId: string;
  };
}

interface Actions {
  loginWithDevice: () => Promise<void>;
  loginWithGoogle: () => Promise<void>;
}

// var _accessToken = localStorage.getItem("sc_builder_access_token");
// var _accessToken = Cookies.get("access_token");
// var _isAuthenticated = _accessToken != null;

const initialState: State = {
  user: undefined,
  isAuthenticated: false,
  isAnonymousUser: true,
  isNewUser: false,
  isNewDevice: false,
};

const auth = getAuth(app);

const useAuthStore = create<State & Actions>()(
  devtools(
    immer((set) => {
      // This function updates the authentication state based on the response from the API.
      const updateAuthState = (resp: AuthResp) => {
        console.log("login response:", resp);
        localStorage.setItem("sc_builder_access_token", resp.access_token);
        Cookies.set("access_token", resp.access_token, {
          secure: true, // Use secure cookies in production
          sameSite: "Strict", // Prevent CSRF attacks
        });

        useUserStore.getState().updateUser({
          id: resp.user_info.user_id,
          deviceId: resp.user_info.device_id,
        });
        set((state) => {
          state.isAuthenticated = true;
          state.isAnonymousUser = true;
          state.isNewUser = resp.is_new_user;
          state.isNewDevice = resp.is_new_device;
          state.user = {
            id: resp.user_info.user_id,
            deviceId: resp.user_info.device_id,
          };
        });
      };

      return {
        ...initialState,

        // This function simulates a device login, which is typically used for anonymous users.
        loginWithDevice: async () => {
          var deviceId = getDeviceId();
          try {
            var resp = await apiService.login({
              login_type: "anonymous",
              device_id: deviceId,
              device_type: "web",
            });
            updateAuthState(resp.data);
          } catch (e) {
            console.error("Login failed:", e);
          }
        },

        // This function handles login with Google, typically using OAuth.
        loginWithGoogle: async () => {
          console.log("Logging in with Google...");
          var deviceId = getDeviceId();
          try {
            const provider = new GoogleAuthProvider();
            var credential = await signInWithPopup(auth, provider);
            const idToken = await credential.user.getIdToken();
            console.log("User signed in successfully", idToken, credential);
            var resp = await apiService.login({
              login_type: "google",
              device_id: deviceId,
              device_type: "web",
              id_token: idToken,
            });
            updateAuthState(resp.data);
          } catch (e) {
            console.error("Error signing in with Google", e);
          }
        },
      };
    }),
    {
      name: "auth-store",
    }
  ),
  shallow
);

export default useAuthStore;
