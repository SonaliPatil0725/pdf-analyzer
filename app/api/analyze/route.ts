import { NextRequest, NextResponse } from "next/server";
import { validatePdfUrl } from "@/lib/validation";
import { downloadPdf } from "@/lib/pdf";
import { analyzePdf } from "@/lib/gemini";

export async function POST(request: NextRequest) {
  try {
    console.log("✅ Step 1: Request received");

    const body = await request.json();
    console.log("✅ Step 2: Body parsed");

    const { pdfUrl } = body;

    const validationError = validatePdfUrl(pdfUrl);

    if (validationError) {
      return NextResponse.json(
        {
          success: false,
          error: validationError,
        },
        { status: 400 }
      );
    }

    console.log("✅ Step 3: URL validated");

    const pdfBuffer = await downloadPdf(pdfUrl);
    console.log("✅ Step 4: PDF downloaded");
    console.log("Buffer Size:", pdfBuffer.length);

    const analysis = await analyzePdf(pdfBuffer);
    // Convert Gemini JSON string to JavaScript object
    let parsedAnalysis;
    try {
      parsedAnalysis = JSON.parse(analysis ?? "{}");
    } catch {
      return NextResponse.json(
        {
          success: false,
          error: "Gemini returned invalid JSON.",
        },
        { status: 500 }
      );
    }
    return NextResponse.json({
    success: true,
    data: parsedAnalysis,
  });
  } catch (error) {
    console.error("❌ FULL ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Something went wrong.",
      },
      { status: 500 }
    );
  }
}