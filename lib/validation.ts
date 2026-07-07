export function validatePdfUrl(pdfUrl: string): string | null {
  // Check if the URL is empty
  if (!pdfUrl.trim()) {
    return "PDF URL is required.";
  }

  try {
    const url = new URL(pdfUrl);

    // Allow only HTTP or HTTPS URLs
    if (!["http:", "https:"].includes(url.protocol)) {
      return "Only HTTP or HTTPS URLs are allowed.";
    }

    return null;
  } catch {
    return "Please enter a valid URL.";
  }
}