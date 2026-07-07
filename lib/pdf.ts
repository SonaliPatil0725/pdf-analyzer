import axios from "axios";

/**
 * Downloads a PDF from a public URL
 * and returns it as a Buffer.
 */
export async function downloadPdf(pdfUrl: string): Promise<Buffer> {
  try {
    const response = await axios.get(pdfUrl, {
      responseType: "arraybuffer",
      timeout: 15000,
    });

    return Buffer.from(response.data);
  } catch {
    throw new Error("Failed to download PDF.");
  }
}

