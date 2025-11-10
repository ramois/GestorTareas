export function sanitizeString(input: any): string {
  if (input === undefined || input === null) return '';
  return String(input).trim();
}
