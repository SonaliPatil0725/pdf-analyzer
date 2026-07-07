import axios from "axios";

export async function downloadPdf(pdfUrl: string): Promise<Buffer> {
  try {
    console.log("Downloading:", pdfUrl);

    const response = await axios.get(pdfUrl, {
      responseType: "arraybuffer",
      timeout: 30000,
      maxRedirects: 5,
      headers: {
        "User-Agent": "Mozilla/5.0",
      },
    });

    console.log("Download successful:", response.status);

    return Buffer.from(response.data);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error("Axios Error:");
      console.error("Message:", error.message);
      console.error("Code:", error.code);
      console.error("Status:", error.response?.status);
      console.error("Response:", error.response?.data);
    } else {
      console.error("Unknown Error:", error);
    }

    throw error;
  }
}