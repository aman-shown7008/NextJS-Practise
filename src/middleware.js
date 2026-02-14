import React from 'react';
import { NextResponse } from 'next/server';

const middleware = (request) => {
    // console.log("Middleware");

    if (request.nextUrl.pathname != "/login") {
        return NextResponse.redirect(new URL("/login", request.url));
    }
}

export default middleware;
