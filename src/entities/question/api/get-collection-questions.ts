import { request } from '@/shared/api';
import type {
  CollectionQuestionsParams,
  CollectionQuestionsResponse,
} from './types';
import { API_BASE_URL } from '@/shared/config';

export const getCollectionQuestions = (
  { collectionId, specializationId, page = 1 }: CollectionQuestionsParams,
  signal?: AbortSignal,
): Promise<CollectionQuestionsResponse> => {
  const url = new URL(`${API_BASE_URL}/questions/public-questions`);
  url.searchParams.set('collection', String(collectionId));
  url.searchParams.set('page', String(page));

  if (
    specializationId !== undefined &&
    Number.isSafeInteger(specializationId) &&
    specializationId > 0
  ) {
    url.searchParams.set('specializationId', String(specializationId));
  }

  return request<CollectionQuestionsResponse>(url, { signal });
};
