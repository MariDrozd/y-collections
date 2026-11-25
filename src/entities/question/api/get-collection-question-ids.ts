import { getCollectionQuestions } from "./get-collection-questions";
import type { CollectionQuestionIdsParams } from "./types";



export const getCollectionQuestionIds = async (
  params: CollectionQuestionIdsParams,
  signal?: AbortSignal,
): Promise<number[]> => {
  const questionIds: number[] = [];
  let page = 1;
  let hasNextPage: boolean;

  do {
    const response = await getCollectionQuestions({ ...params, page }, signal);

    questionIds.push(...response.data.map(({ id }) => id));

    hasNextPage = page * response.limit < response.total;
    page += 1;
  } while (hasNextPage);

  return questionIds;
};