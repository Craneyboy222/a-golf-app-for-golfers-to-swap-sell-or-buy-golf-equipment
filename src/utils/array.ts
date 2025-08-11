export const uniqueArray = (array: any[]): any[] => {
  return Array.from(new Set(array));
};

export const flattenArray = (array: any[]): any[] => {
  return array.reduce((acc, val) => Array.isArray(val) ? acc.concat(flattenArray(val)) : acc.concat(val), []);
};

console.log('Array utility loaded');