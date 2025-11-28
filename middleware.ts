import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Define protected routes that require authentication
const protectedRoutes = [
  "/dashboard",
  "/dashboard/user",
  "/dashboard/farmer",
  "/products",
];

// Define auth routes that should redirect to dashboard if already logged in
const authRoutes = ["/login", "/signup"];

// Define public routes that anyone can access
const publicRoutes = ["/", "/about"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Get the auth token from cookies
  const token = request.cookies.get("hh_auth_token")?.value;
  const userRole = request.cookies.get("hh_user_role")?.value;
  
  // Check if user is authenticated
  const isAuthenticated = !!token;
  
  // Check if the current path is a protected route
  const isProtectedRoute = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  );
  
  // Check if the current path is an auth route
  const isAuthRoute = authRoutes.some((route) => pathname.startsWith(route));
  
  // Check if the current path is a public route
  const isPublicRoute = publicRoutes.some((route) => pathname === route);
  
  // If user is not authenticated and trying to access protected route
  if (!isAuthenticated && isProtectedRoute) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("redirect", pathname);
    return NextResponse.redirect(url);
  }
  
  // If user is authenticated and trying to access auth routes
  if (isAuthenticated && isAuthRoute) {
    const url = request.nextUrl.clone();
    
    // Redirect to appropriate dashboard based on user role
    if (userRole === "farmer") {
      url.pathname = "/dashboard/farmer";
    } else if (userRole === "user") {
      url.pathname = "/dashboard/user";
    } else {
      url.pathname = "/dashboard";
    }
    
    return NextResponse.redirect(url);
  }
  
  // Role-based access control
  if (isAuthenticated && pathname.startsWith("/dashboard/")) {
    if (pathname.startsWith("/dashboard/farmer") && userRole !== "farmer") {
      const url = request.nextUrl.clone();
      url.pathname = "/dashboard/user";
      return NextResponse.redirect(url);
    }
    
    if (pathname.startsWith("/dashboard/user") && userRole !== "user") {
      const url = request.nextUrl.clone();
      url.pathname = "/dashboard/farmer";
      return NextResponse.redirect(url);
    }
  }
  
  // Add security headers
  const response = NextResponse.next();
  
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=()"
  );
  
  // Add custom header to track authentication status
  if (isAuthenticated) {
    response.headers.set("X-User-Authenticated", "true");
    if (userRole) {
      response.headers.set("X-User-Role", userRole);
    }
  }
  
  return response;
}

// Configure which routes the middleware should run on
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (images, etc.)
     */
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.png$|.*\\.jpg$|.*\\.jpeg$|.*\\.gif$|.*\\.svg$).*)",
  ],
};
