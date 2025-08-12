import { devtools } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";
import { createWithEqualityFn as create } from "zustand/traditional";
import { shallow } from "zustand/shallow";
import apiService from "@/net/api-service";
import useDeviceId, { getDeviceId } from "@/hooks/useDeviceId";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import app from "@/lib/firebase/app";

interface State {
  isAuthenticated: boolean;
  isAnonymousUser: boolean;
  user?: {
    id: string;
    deviceId: string;
  };
}

interface Actions {
  loginWithDevice: () => Promise<void>;
  loginWithGoogle: () => Promise<void>;
}

const initialState: State = {
  isAuthenticated: false,
  isAnonymousUser: true,
  user: undefined,
};

const auth = getAuth(app);

const useAuthStore = create<State & Actions>()(
  devtools(
    immer((set) => ({
      ...initialState,

      // This function handles login with Google, typically using OAuth.
      loginWithGoogle: async () => {
        console.log("Logging in with Google...");
        var deviceId = getDeviceId();
        console.log("Device ID:", deviceId);
        try {
          const provider = new GoogleAuthProvider();
          var credential = await signInWithPopup(auth, provider);
          const idToken = await credential.user.getIdToken();
          console.log("ID Token:", idToken);
          console.log("User signed in successfully", credential);
          // // var resp = await apiService.login({
          // //   login_type: "google",
          // //   device_id: "device-id-12345", // Replace with actual device ID
          // //   device_type: "web", // Specify the device type
          // //   device_info: JSON.stringify({
          // //     browser: "Chrome",
          // //     os: "Windows",
          // //     version: "1.0.0",
          // //   }),
          // //   redirect_uri: "http://localhost:3000/auth/callback", // Replace with your actual redirect URI
          // // });
          // console.log(
          //   "User signed in successfully"
          //   // resp,
          //   // resp.data,
          //   // resp.data.is_new_user,
          //   // resp.data.is_new_device,
          //   // resp.data.user_info.id,
          //   // resp.data.user_info.device_id
          // );
          var resp = await apiService.login({
            login_type: "google",
            device_id: deviceId, // Replace with actual device ID
            device_type: "web", // Specify the device type
          });

          const data = resp.data;
          console.log("Google login response:", data);

          set((state) => {
            state.isAuthenticated = true;
            state.isAnonymousUser = false;
            state.user = {
              id: data.user_info.id,
              deviceId: data.user_info.device_id,
            };
          });
        } catch (e) {
          console.error("Error signing in with Google", e);
        }
      },

      // This function simulates a device login, which is typically used for anonymous users.
      loginWithDevice: async () => {
        var deviceId = useDeviceId();
        try {
          var resp = await apiService.login({
            login_type: "anonymous",
            device_id: deviceId,
            device_type: "web", // Specify the device type
          });

          const data = resp.data;

          set((state) => {
            state.isAuthenticated = true;
            state.isAnonymousUser = true;
            state.user = {
              id: data.user_info.id,
              deviceId: data.user_info.device_id,
            };
          });
        } catch (e) {
          console.error("Login failed:", e);
        }
      },
    })),
    {
      name: "auth-store",
    }
  ),
  shallow
);

export default useAuthStore;

export const useAuth = () => {
  const {
    isAuthenticated,
    isAnonymousUser,
    user,
    loginWithGoogle,
    loginWithDevice,
  } = useAuthStore(
    (state) => ({
      isAuthenticated: state.isAuthenticated,
      isAnonymousUser: state.isAnonymousUser,
      user: state.user,
      loginWithGoogle: state.loginWithGoogle,
      loginWithDevice: state.loginWithDevice,
    }),
    shallow
  );

  return {
    isAuthenticated,
    isAnonymousUser,
    user,
    loginWithGoogle,
    loginWithDevice,
  };
};
