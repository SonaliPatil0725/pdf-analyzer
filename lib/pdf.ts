import axios from "axios";

/**
 * Downloads a PDF from a direct public URL.
 */
export async function downloadPdf(pdfUrl: string): Promise<Buffer> {
  try {
    console.log("Downloading:", pdfUrl);

    const response = await axios.get(pdfUrl, {
      responseType: "arraybuffer",
      timeout: 60000,
      maxRedirects: 5,
      headers: {
        "User-Agent": "Mozilla/5.0",
      },
    });

    const contentType = response.headers["content-type"];
    if (
      typeof contentType === "string" && !contentType.toLowerCase().includes("application/pdf")
    ) {
      throw new Error("The provided URL does not point to a PDF document.");
    }

    console.log("Download successful:", response.status);

    return Buffer.from(response.data);

  } catch (error) {
    console.error("DOWNLOAD ERROR:", error);

    if (axios.isAxiosError(error)) {
      if (error.code === "ECONNABORTED") {
        throw new Error(
          "The PDF download timed out. Please try again with another PDF."
        );
      }

      if (error.response?.status === 404) {
        throw new Error("PDF not found. Please check the URL.");
      }

      if (error.response?.status === 403) {
        throw new Error(
          "Access denied. Please use a publicly accessible PDF."
        );
      }
    }

    throw new Error(
      "Failed to download the PDF. Please provide a valid public PDF URL."
    );
  }
}