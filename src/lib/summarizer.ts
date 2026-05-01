/**
 * Generates a concise summary for a note based on its content.
 * Rules:
 * - Uses the first meaningful (non-empty) line.
 * - Maximum length of 80 characters.
 * - Cleans up extra whitespace.
 */
export function generateSummary(content: string): string {
  if (!content || content.trim() === '') {
    return '';
  }

  // Get first non-empty line
  const lines = content.split('\n').map(l => l.trim()).filter(l => l.length > 0);
  
  if (lines.length === 0) {
    return '';
  }

  let summary = lines[0];

  // Clean up the string
  summary = summary.replace(/\s+/g, ' ');

  // Enforce max length
  if (summary.length > 80) {
    summary = summary.substring(0, 77) + '...';
  }

  return summary;
}
