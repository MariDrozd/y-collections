import { CollectionCard } from "@/entities/collection";
import type { CollectionsResponse } from "@/entities/collection";
import styles from './CollectionsList.module.scss';

type CollectionsListProps = {
	data: CollectionsResponse | undefined;
	isPending: boolean;
  isError: boolean;
  error: Error | null;
}

export const CollectionsList = ({
  data,
  isPending,
  isError,
  error,
}: CollectionsListProps) => {

	if (isPending) {
    return <p>Загрузка коллекций…</p>;
  }

  if (isError) {
    return <p>Не удалось загрузить коллекции: {error?.message}</p>;
	}
	
	if (!data) {
    return null;
	}
	
	if (data.data.length === 0) {
    return <p>Коллекции не найдены.</p>;
  }

	return (
		<ul className={styles.list}>
        {data.data.map((collection) => {
          return (
            <li key={collection.id} className={styles.listItem}>
              <CollectionCard collection={collection} />
            </li>
          );
        })}
      </ul>
	)
}