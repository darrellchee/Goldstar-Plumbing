const DEFAULT_EMBED = "https://www.google.com/maps?q=Goldstar+Plumbing+Merrylands&output=embed";

export function createGoogleMapsEmbedUrl(googleMapsLink: string): string {
  try {
    const parsed = new URL(googleMapsLink);

    if (!/(^|\.)google\.com$/i.test(parsed.hostname)) {
      return DEFAULT_EMBED;
    }

    const placeMatch = parsed.pathname.match(/\/maps\/place\/([^/]+)/i);
    const searchQuery = parsed.searchParams.get("q");

    const placeName = placeMatch?.[1]
      ? decodeURIComponent(placeMatch[1]).replace(/\+/g, " ")
      : null;

    const query = placeName ?? searchQuery ?? "Goldstar Plumbing Merrylands";

    return `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
  } catch {
    return DEFAULT_EMBED;
  }
}
