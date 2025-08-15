"use client";

import { Button } from "@/components/ui/button";
import useAuthStore from "@/store/auth";
// import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
// const provider = new GoogleAuthProvider();

// function signInWithGoogle() {
//   console.log("sign in with google");
//   signInWithPopup(auth, provider)
//     .then((result) => {
//       // This gives you a Google Access Token. You can use it to access the Google API.
//       const credential = GoogleAuthProvider.credentialFromResult(result);
//       const token = credential?.accessToken;
//       // The signed-in user info.
//       const user = result.user;
//       // IdP data available using getAdditionalUserInfo(result)
//       // ...
//       console.log("signinwithgoogle", token, user);
//     })
//     .catch((error) => {
//       // Handle Errors here.
//       const errorCode = error.code;
//       const errorMessage = error.message;
//       // The email of the user's account used.
//       const email = error.customData.email;
//       // The AuthCredential type that was used.
//       const credential = GoogleAuthProvider.credentialFromError(error);
//       // ...
//       console.log("signin with google", error);
//     });
// }

export default function AuthView() {
  const { loginWithGoogle, loginWithDevice } = useAuthStore();

  return (
    <div className="flex flex-col w-full">
      <div className="flex flex-col w-full justify-stretch items-center gap-4">
        <div className="text-xl">Welcome to SparkCloud</div>
        <Button
          variant="outline"
          size="lg"
          className="w-full"
          onClick={() => {
            loginWithGoogle();
          }}
        >
          Continue with Google
        </Button>
        <Button
          variant="outline"
          size="lg"
          className="w-full"
          onClick={() => {
            loginWithDevice();
          }}
        >
          Continue with Visitor
        </Button>
      </div>
    </div>
  );
}
