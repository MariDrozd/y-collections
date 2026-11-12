import type { CollectionsResponse, GetCollectionsParams } from './types';

export const getCollections = async (
  params: GetCollectionsParams = {},
): Promise<CollectionsResponse> => {
  const url = new URL('https://api.yeatwork.ru/collections/public');

  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined) return;

    if (Array.isArray(value)) {
      if (value.length > 0) {
        url.searchParams.set(key, value.join(','));
      }

      return;
    }

    url.searchParams.set(key, String(value));
  });

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Error while fetching collections (${response.status})`);
  }

  const data = await response.json();

  return data;
};
