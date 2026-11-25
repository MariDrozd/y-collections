import { useQuery } from "@tanstack/react-query"
import { getQuestionById } from "./get-question-by-id"


export const useQuestion = (id: number) => {
	return useQuery({
		queryKey: ['question', id],
		queryFn: ({signal}) => getQuestionById(id, signal),
		enabled: Number.isSafeInteger(id) && id > 0,
	})
}