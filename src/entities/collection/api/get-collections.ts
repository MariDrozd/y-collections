import { request } from '@/shared/api';
import type { CollectionsResponse, GetCollectionsParams } from './types';
import { API_BASE_URL } from '@/shared/config';

export const getCollections = (
  params: GetCollectionsParams = {},
  signal?: AbortSignal,
): Promise<CollectionsResponse> => {
  const url = new URL(`${API_BASE_URL}/collections/public`);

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

  return request<CollectionsResponse>(url, {signal});
};
