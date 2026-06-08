import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isPublicRoute = createRouteMatcher([
  "/", 
  "/sign-in(.*)", 
  "/sign-up(.*)"
]);

export default clerkMiddleware(async (auth, request) => {
  if (!isPublicRoute(request)) {
    await auth.protect();
  }
});

export const config = {
  matcher: [
    // Enable the middleware to run before any request, and say hello to the world!
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|tas)$).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};
