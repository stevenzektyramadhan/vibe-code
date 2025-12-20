import { auth } from "@/auth"
 
export default auth((req) => {
  const isLoggedIn = !!req.auth
  const isOnDashboard = req.nextUrl.pathname.startsWith('/dashboard')
  const isOnSimulation = req.nextUrl.pathname.startsWith('/simulation')
  
  if (isOnDashboard || isOnSimulation) {
    if (isLoggedIn) return
    return Response.redirect(new URL('/login', req.nextUrl))
  }
  
  // Optional: Redirect to dashboard if logged in and trying to access login page
  const isOnLogin = req.nextUrl.pathname.startsWith('/login')
  if (isOnLogin && isLoggedIn) {
      return Response.redirect(new URL('/dashboard', req.nextUrl))
  }
})
 
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
