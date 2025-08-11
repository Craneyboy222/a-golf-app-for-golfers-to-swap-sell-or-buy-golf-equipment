export const parseCurrency = (value: string): number => {
  return parseFloat(value.replace(/[^0-9.-]+/g, ''));
};

export const convertCurrency = (amount: number, rate: number): number => {
  return amount * rate;
};

console.log('Currency utility loaded');