export function getSafeInternalRedirect(value: string | string[] | undefined) {
  const path = Array.isArray(value) ? value[0] ?? "" : value ?? "";
  if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) {
    return "/dashboard";
  }
  return path;
}
