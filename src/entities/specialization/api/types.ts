export type SpecializationDto = {
  id: number;
	title: string;
	description: string;
};

export type SpecializationsResponse = {
	data: SpecializationDto[];
	page: number;
	limit: number;
	total: number;
};

export type SpecializationsParams = {
  page?: number;
  limit?: number;
	authorId?: string;
	title?: string;
};
