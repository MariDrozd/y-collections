export type SpecializationDto = {
  id: number;
  title: string;
};

export type SpecializationsResponse = {
  data: SpecializationDto[];
  page: number;
  limit: number;
  total: number;
};
