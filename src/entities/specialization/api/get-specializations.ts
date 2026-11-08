import type { SpecializationDto, SpecializationsResponse } from './types';

export const getSpecializations = async (): Promise<SpecializationDto[]> => {
  const specializations: SpecializationDto[] = [];
  let page = 1;
  let total: number;

  do {
    const url = new URL('https://api.yeatwork.ru/specializations');
    url.searchParams.set('page', String(page));
    url.searchParams.set('limit', '50');

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('Error while fetching specializations');
    }

    const data: SpecializationsResponse = await response.json();

    specializations.push(...data.data);
    total = data.total;

    if (data.data.length === 0 && specializations.length < total) {
      throw new Error('Не удалось загрузить полный список специализаций');
    }

    page += 1;
  } while (specializations.length < total);

  return specializations;
};
