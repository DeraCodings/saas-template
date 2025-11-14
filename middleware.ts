import { updateSession } from "@/lib/supabase/middleware";
import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/api/paddle/webhook")) {
    return NextResponse.next();
  }
  return await updateSession(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|api/paddle/webhook|privacy|terms-conditions|refund-policy|pricing|features|about|blog|.*\\.(?:svg|png|jpg|jpeg|gif|webp|webm)$).*)",
  ],
};
