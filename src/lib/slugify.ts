/**
 * Generate a subdomain string from restaurant name
 * Example: "John's Fine Dine" => "johnsfinedine"
 */
export function generateSubdomain(name: string): string {
  if (!name) return "";

  return name
    .trim() // remove leading/trailing spaces
    .toLowerCase() // convert to lowercase
    .replace(/\s+/g, "") // remove all spaces
    .replace(/[^a-z0-9]/g, ""); // remove special characters
}
