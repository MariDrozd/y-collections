import { useQuery } from '@tanstack/react-query';
import { getCollectionById } from './get-collection-by-id';

export const useCollectionById = (id: number) => {
  return useQuery({
    queryKey: ['collection', id],
    queryFn: ({signal}) => getCollectionById(id, signal),
    enabled: Number.isSafeInteger(id) && id > 0,
  });
};
