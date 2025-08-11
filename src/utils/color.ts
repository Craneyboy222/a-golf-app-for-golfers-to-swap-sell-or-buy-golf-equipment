/* Color utilities */

export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  let sanitizedHex = hex.replace('#', '');
  if (sanitizedHex.length === 3) {
    sanitizedHex = sanitizedHex.split('').map(char => char + char).join('');
  }
  if (sanitizedHex.length !== 6) {
    return null;
  }
  const bigint = parseInt(sanitizedHex, 16);
  return {
    r: (bigint >> 16) & 255,
    g: (bigint >> 8) & 255,
    b: bigint & 255
  };
}

export function rgbToHex(r: number, g: number, b: number): string {
  return '#' + [r, g, b].map(x => {
    const hex = x.toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  }).join('');
}