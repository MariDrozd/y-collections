import { request } from "@/shared/api";
import type { QuestionDto } from "./types";
import { API_BASE_URL } from '@/shared/config';


export const getQuestionById = (
	id: number,
	signal?: AbortSignal,
): Promise<QuestionDto> => {
	const url = `${API_BASE_URL}/questions/public-questions/${id}`;

  return request<QuestionDto>(url, {signal});
}