/* Address utilities */

export function formatAddress(addressObj: { street: string, city: string, state: string, zip: string }): string {
  return `${addressObj.street}, ${addressObj.city}, ${addressObj.state} ${addressObj.zip}`;
}

export function validateZipCode(zip: string): boolean {
  const zipRegex = /^\d{5}(-\d{4})?$/;
  return zipRegex.test(zip);
}