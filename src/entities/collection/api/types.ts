type CollectionCompanyDto = {
  id: string;
  title: string;
  imageSrc: string | null;
};

type CollectionSpecializationDto = {
  id: number;
  title: string;
};

export type CollectionListItemDto = {
  id: number;
  title: string;
  description: string;
  imageSrc: string | null;
  isFree: boolean;
  keywords: string[];
  company: CollectionCompanyDto | null;
  specializations: CollectionSpecializationDto[];
  questionsCount: number;
  tasksCount: number;
  testQuestionsCount: number;
  createdBy: { username: string } | null;
};

export type CollectionsResponse = {
  data: CollectionListItemDto[];
  page: number;
  limit: number;
  total: number;
};

export type GetCollectionsParams = {
  page?: number;
  limit?: number;
  isFree?: boolean;
  specializations?: number[];
  titleOrDescriptionSearch?: string;
};