import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
    if (request.nextUrl.pathname === "/product/courier-Bags-Flyers") {
        return NextResponse.redirect(
            new URL("/product/courier-bags-flyers", request.url),
            308
        );
    }
    return NextResponse.next();
}

export const config = {
    matcher: ["/product/courier-Bags-Flyers"],
};
