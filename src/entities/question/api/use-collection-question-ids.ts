import { useQuery } from '@tanstack/react-query';
import {  getCollectionQuestionIds } from './get-collection-question-ids';
import type { CollectionQuestionIdsParams } from './types';

export const useCollectionQuestionIds = ({
  collectionId,
  specializationId,
}: CollectionQuestionIdsParams) =>
  useQuery({
    queryKey: ['questions', 'collection-ids', collectionId, specializationId],
    queryFn: ({signal}) => getCollectionQuestionIds({ collectionId, specializationId }, signal),
    enabled: Number.isSafeInteger(collectionId) && collectionId > 0,
  });