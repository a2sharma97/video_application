import { withAuth } from "next-auth/middleware"
import { NextResponse } from "next/server"

export default withAuth(
    function middleware() {
        // Custom middleware logic can be added here
        return NextResponse.next()
    },
    {
    callbacks: {
        authorized({ req , token }) {
            const {pathname} = req.nextUrl
            if(pathname === "/login" || pathname === "/register" || pathname.startsWith("/api/auth")) {
                return true
            }
            if(pathname === "/" || pathname.startsWith("/api/videos")) {
                return true
            }
            return !!token
        }
    }       
}
)
// 2 47
export const config = {
    matcher: [/*
        * Match all request paths except for the ones starting with:
        * - _next/static (static files)
        * - _next/image (image optimization files)
        * - favicon.ico (favicon file)
        * - public (public folder)
        */
        "/((?!api|_next/static|_next/image|favicon.ico|public).*)",]
}