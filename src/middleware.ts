import { NextResponse, NextRequest } from "next/server";
import apiService from "./net/api-service";
import { HTTP_COOKIE_NAMES } from "./consts/http";

// This function can be marked `async` if using `await` inside
export async function middleware(request: NextRequest) {
  console.log("Middleware triggered for request:", request.url);
  // if (!request.cookies.get(HTTP_COOKIE_NAMES.AUTH_TOKEN)) {
  //   var deviceId =
  //     request.cookies.get(HTTP_COOKIE_NAMES.DEVICE_ID)?.value ?? "dadadada";
  //   try {
  //     var resp = await apiService.login({
  //       login_type: "anonymous",
  //       device_id: deviceId,
  //       device_type: "web",
  //     });
  //     console.log(resp);
  //   } catch (e) {}
  // }

  // if (!request.nextUrl.pathname.startsWith("/home")) {
  //   return NextResponse.redirect(new URL("/home", request.url));
  // }

  // }
  var response = NextResponse.next();
  // response.cookies.set(HTTP_COOKIE_NAMES.AUTH_TOKEN, "testtokenvalue", {
  //   path: "/",
  //   httpOnly: true,
  //   secure: process.env.NODE_ENV === "production",
  // });
  // response.cookies.set(HTTP_COOKIE_NAMES.DEVICE_ID, "testdeviceid", {
  //   path: "/",
  //   httpOnly: true,
  //   secure: process.env.NODE_ENV === "production",
  // });
  return response;
}

export const config = {
  matcher: [
    "/dashboard",
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     */
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.well-known).*)",
  ],
};
