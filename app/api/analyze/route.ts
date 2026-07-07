import { NextResponse } from "next/server";

// Temporary GET route for testing
export async function GET() {
  return NextResponse.json({
    success: true,
    message: "Backend API is working!"
  });
}

export async function POST() {
  return NextResponse.json({
    success: true,
    message: "Backend API is working!"
  });
}