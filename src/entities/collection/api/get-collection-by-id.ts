import { request } from '@/shared/api';
import type { CollectionListItemDto } from './types';
import { API_BASE_URL } from '@/shared/config';

export const getCollectionById = (
  id: number,
  signal: AbortSignal
): Promise<CollectionListItemDto> => {
  return request<CollectionListItemDto>(
    `${API_BASE_URL}/collections/${id}/public`, {signal}
  );
};
