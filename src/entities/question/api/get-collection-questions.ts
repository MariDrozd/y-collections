import type { CollectionQuestionsParams, CollectionQuestionsResponse } from './types';

export const getCollectionQuestions = async (
  {collectionId, specializationId, page = 1} : CollectionQuestionsParams
): Promise<CollectionQuestionsResponse> => {
  const url = new URL('https://api.yeatwork.ru/questions/public-questions');
  url.searchParams.set('collection', String(collectionId));
  url.searchParams.set('page', String(page));

  if (
    specializationId !== undefined &&
    Number.isSafeInteger(specializationId) &&
    specializationId > 0) {
    url.searchParams.set('specializationId', String(specializationId));
  }

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Error while fetching questions (${response.status})`);
  }

  return response.json();
};
