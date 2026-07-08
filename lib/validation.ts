export function validatePdfUrl(url: string): string | null {
  if (!url.trim()) {
    return "Please enter a PDF URL.";
  }

  try {
    const parsedUrl = new URL(url);

    if (
      parsedUrl.protocol !== "http:" &&
      parsedUrl.protocol !== "https:"
    ) {
      return "Please enter a valid URL starting with http:// or https://.";
    }

    // Detect Google Drive links
    if (
      parsedUrl.hostname.includes("drive.google.com") ||
      parsedUrl.hostname.includes("docs.google.com")
    ) {
      return "Google Drive links are not supported. Please provide a direct, publicly accessible PDF URL.";
    }

    return null;
  } catch {
    return "Please enter a valid URL.";
  }
}