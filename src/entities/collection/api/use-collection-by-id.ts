import { useQuery } from '@tanstack/react-query';
import { getCollectionById } from './get-collection-by-id';

export const useCollectionById = (id: number) => {
  return useQuery({
    queryKey: ['collection', id],
    queryFn: () => getCollectionById(id),
    enabled: Number.isSafeInteger(id) && id > 0,
  });
};
