export type QuestionDto = {
  id: number;
  title: string;
  rate: number;
  complexity: number;
  shortAnswer: string;
  longAnswer: string;
  imageSrc: string;
};

export type CollectionQuestionsResponse = {
  data: QuestionDto[];
  page: number;
  limit: number;
  total: number;
};

export type CollectionQuestionsParams = {
  collectionId: number;
  specializationId?: number;
  page?: number;
};
