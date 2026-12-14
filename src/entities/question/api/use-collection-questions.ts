import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getCollectionQuestions } from './get-collection-questions'
import type { CollectionQuestionsParams } from './types';

export const useCollectionQuestions = ({collectionId, specializationId, page = 1}: CollectionQuestionsParams) =>
  useQuery({
    queryKey: ['questions', 'collection', collectionId, specializationId, page],
    queryFn: ({signal}) => getCollectionQuestions({collectionId, specializationId, page}, signal),
    enabled: Number.isSafeInteger(collectionId) && collectionId > 0,
    placeholderData: keepPreviousData
  });