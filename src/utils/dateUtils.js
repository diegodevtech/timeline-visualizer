export const daysBetween = (start, end) => {
  const s = new Date(start);
  const e = new Date(end);
  return Math.max(1, (e - s) / (1000 * 60 * 60 * 24) + 1);
};

export const daysFromStart = (date, base = "2021-01-01") => {
  const start = new Date(base);
  const current = new Date(date);
  return Math.max(0, (current - start) / (1000 * 60 * 60 * 24));
};
