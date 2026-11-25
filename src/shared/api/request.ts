export const request = async <T>(
  url: string | URL,
  options?: RequestInit,
): Promise<T> => {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(`Ошибка HTTP (${response.status})`);
  }

  return response.json();
};
