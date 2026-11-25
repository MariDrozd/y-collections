import { request } from '@/shared/api';
import type { SpecializationDto, SpecializationsResponse } from './types';
import { API_BASE_URL } from '@/shared/config';

export const getSpecializations = async (
  signal: AbortSignal,
): Promise<SpecializationDto[]> => {
  const specializations: SpecializationDto[] = [];
  let page = 1;
  let total: number;

  do {
    const url = new URL(`${API_BASE_URL}/specializations`);
    url.searchParams.set('page', String(page));
    url.searchParams.set('limit', '50');

    const data = await request<SpecializationsResponse>(url, {signal});

    specializations.push(...data.data);
    total = data.total;

    if (data.data.length === 0 && specializations.length < total) {
      throw new Error('Не удалось загрузить полный список специализаций');
    }

    page += 1;
  } while (specializations.length < total);

  return specializations;
};
