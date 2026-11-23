export type QuestionDto = {
  id: number;
  title: string;
  description: string;
  rate: number;
  complexity: number;
  shortAnswer: string;
  longAnswer: string;
  imageSrc: string | null;
  keywords: string[];
  createdBy: QuestionAuthor | null;
  questionSkills: QuestionSkill[];
};

type QuestionAuthor = {
  id: string;
  username: string;
};

type QuestionSkill = {
  id: number;
  title: string;
  imageSrc: string | null;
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

export type CollectionQuestionIdsParams = Pick<
  CollectionQuestionsParams,
  'collectionId' | 'specializationId'
>;