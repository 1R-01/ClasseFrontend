import { type NextRequest, NextResponse } from "next/server"
import { createServerClient } from "@supabase/ssr"

export async function middleware(request: NextRequest) {
  const response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            response.cookies.set(name, value, options)
          })
        },
      },
    },
  )

  const { data } = await supabase.auth.getSession()

  // Redirect to login if accessing protected routes
  if (!data.session) {
    const publicRoutes = [
      "/",
      "/auth/accesso",
      "/auth/registrazione",
      "/scopri-piu",
      "/guida",
      "/privacy",
      "/centro-aiuto",
      "/contatti",
    ]
    const isPublicRoute = publicRoutes.some((route) => request.nextUrl.pathname === route)

    if (!isPublicRoute && !request.nextUrl.pathname.startsWith("/api")) {
      return NextResponse.redirect(new URL("/auth/accesso", request.url))
    }
  }

  return response
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
}
