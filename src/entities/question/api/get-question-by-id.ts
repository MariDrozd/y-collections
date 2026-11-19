import type { QuestionDto } from "./types";

export const getQuestionById = async (id: number): Promise<QuestionDto> => {
	const url = `https://api.yeatwork.ru/questions/public-questions/${id}`;

	const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Error while fetching question by id (${response.status})`);
  }

  return response.json();
}