import type { CollectionListItemDto } from "./types";


export const getCollectionById = async (id: number): Promise<CollectionListItemDto> => {
	const response = await fetch(`https://api.yeatwork.ru/collections/${id}/public`);

	if (!response.ok) {
    throw new Error(`Error while fetching collection (${response.status})`);
  }

  const data = await response.json();

  return data;
}