import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getCollections } from './get-collections';
import type { GetCollectionsParams } from './types';

export const useCollections = (params: GetCollectionsParams) => {
  return useQuery({
    queryKey: ['collections', params],
    queryFn: ({ signal }) => getCollections(params, signal),
    placeholderData: keepPreviousData,
  });
};
