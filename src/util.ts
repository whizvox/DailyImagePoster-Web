const formatBytes = (n: number): string => {
  if (n < 1000) {
    return `${n} B`;
  }
  if (n < 1e6) {
    return `${(n / 1000).toFixed(1)} KB`;
  }
  if (n < 1e9) {
    return `${(n / 1e6).toFixed(1)} MB`;
  }
  if (n < 1e12) {
    return `${(n / 1e9).toFixed(1)} GB`;
  }
  return `${(n / 1e12).toFixed(1)} TB`;
};

const strictParseInt = (str: string): number => {
  const num = Number(str);
  if (!Number.isNaN(num) && Math.floor(num) === num) {
    return num;
  }
  return NaN;
};

const parsePostNumber = (num: string): [number, number] | null => {
  const result = strictParseInt(num);
  if (!Number.isNaN(result)) {
    if (result < 1) {
      return null;
    }
    return [result, 0];
  }
  const index = num.indexOf(".");
  if (index >= 0) {
    const main = strictParseInt(num.substring(0, index));
    const sub = strictParseInt(num.substring(index + 1));
    if (!Number.isNaN(main) && !Number.isNaN(sub) && main > 0 && sub >= 0) {
      return [main, sub];
    }
  }
  return null;
};

export { formatBytes, parsePostNumber, strictParseInt };
