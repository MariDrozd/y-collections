export const getPaginationItems = (page: number, totalPages: number) => {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const start = Math.max(2, Math.min(page - 2, totalPages - 5));
  const end = start + 4;

  const middlePages = [];
  for (let num = start; num <= end; num++) {
    middlePages.push(num);
  }

  const items: (number | '...')[] = [1];

  if (start > 2) {
    items.push('...');
  }
  items.push(...middlePages);
  if (end < totalPages - 1) {
    items.push('...');
  }
  items.push(totalPages);

  return items;
};
