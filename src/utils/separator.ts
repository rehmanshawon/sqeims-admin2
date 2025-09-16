// todo magic number removal to const variable

// exm: 123,456,789.00
export const decimalSeparatorInThousand = (value: any, decimal: any) => {
    return new Intl.NumberFormat("en-US").format(value);
  // return parseFloat(parseFloat(value).toFixed(decimal)).toLocaleString();
};

// exm: 12,34,56,789.00
export const decimalSeparatorInIndian = (value: any) => {
  try {
    return new Intl.NumberFormat("en-IN").format(value);
  } catch (e) {
    return false;
  }
};
