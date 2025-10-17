export { auth as middleware } from "./auth";

export const config = {
  matcher: [
    "/items/:path*",
    "/api/items/:path*",
    "/api/claims/:path*",
    "/create",
  ],
};


