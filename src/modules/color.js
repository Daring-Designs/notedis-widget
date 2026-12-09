// Choose a legible ink colour (near-black or white) to sit on an accent colour,
// by the accent's perceived brightness. Falls back to white for anything that
// is not a 3- or 6-digit hex colour.
export function readableInkOn(color) {
  const hex = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(color).trim());

  if (!hex) {
    return '#ffffff';
  }

  const digits = hex[1].length === 3 ? hex[1].replace(/./g, '$&$&') : hex[1];
  const [red, green, blue] = [0, 2, 4].map((offset) => parseInt(digits.slice(offset, offset + 2), 16));

  return (red * 299 + green * 587 + blue * 114) / 1000 > 150 ? '#111827' : '#ffffff';
}
