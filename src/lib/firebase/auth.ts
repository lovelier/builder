import apiService from "@/net/api-service";
import app from "./app";

import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
} from "firebase/auth";
import useAuthStore from "@/store/auth";

export const auth = getAuth(app);

export async function signInWithGoogle() {
  const provider = new GoogleAuthProvider();

  console.log(app);
  console.log(auth);

  // fetch("http://localhost:8000/v1/passport/login", {
  //   method: "POST",
  //   headers: {
  //     "Content-Type": "application/json",
  //   },
  //   body: JSON.stringify({
  //     provider: "google",
  //     device_id: "device-id-12345", // Replace with actual device ID
  //     device_type: "web", // Specify the device type
  //     device_info: JSON.stringify({
  //       browser: "Chrome",
  //       os: "Windows",
  //       version: "1.0.0",
  //     }),

  //     redirect_uri: "http://localhost:3000/auth/callback", // Replace with your actual redirect URI
  //   }),
  // })
  //   .then((response) => {
  //     if (!response.ok) {
  //       throw new Error("Network response was not ok");
  //     }
  //   })
  //   .catch((error) => {
  //     console.error("Error during sign-in:", error);
  //   });

  const { loginWithGoogle } = useAuthStore();

  try {
    var credential = await signInWithPopup(auth, provider);
    const idToken = await credential.user.getIdToken();
    console.log("ID Token:", idToken);
    console.log("User signed in successfully", credential);
    var resp = await apiService.login({
      login_type: "google",
      device_id: "device-id-12345", // Replace with actual device ID
      device_type: "web", // Specify the device type
      device_info: JSON.stringify({
        browser: "Chrome",
        os: "Windows",
        version: "1.0.0",
      }),
      redirect_uri: "http://localhost:3000/auth/callback", // Replace with your actual redirect URI
    });
    console.log(
      "User signed in successfully",
      resp,
      resp.data,
      resp.data.is_new_user,
      resp.data.is_new_device,
      resp.data.user_info.id,
      resp.data.user_info.device_id
    );
  } catch (error) {
    console.error("Error signing in with Google", error);
  }
}
