import { useSearchParams } from 'react-router';
import { CollectionCard, useCollections } from '@/entities/collection';
import styles from './CollectionsPage.module.scss';
import { Pagination } from '@/shared/ui/pagination';

export const CollectionsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const pageFromUrl = Number(searchParams.get('page'));
  const page =
    Number.isSafeInteger(pageFromUrl) && pageFromUrl >= 1 ? pageFromUrl : 1;

  const { isPending, isError, data, error } = useCollections({
    page,
    limit: 10,
    isFree: true,
  });

  const handlePageChange = (nextPage: number) => {
    setSearchParams((prevParams) => {
      const nextParams = new URLSearchParams(prevParams);
      nextParams.set('page', String(nextPage));

      return nextParams;
    });
  };

  if (isPending) {
    return <p>Загрузка коллекций…</p>;
  }

  if (isError) {
    return <p>Не удалось загрузить коллекции: {error.message}</p>;
  }

  const totalPages = Math.ceil(data.total / data.limit);

  return (
    <div className={styles.collections}>
      <h1 className={styles.title}>Коллекции</h1>
      {!data.data.length && <div>Collections not found</div>}

      <ul className={styles.list}>
        {data.data.map((collection) => {
          return (
            <li key={collection.id}>
              <CollectionCard collection={collection} />
            </li>
          );
        })}
      </ul>

      <div className={styles.pagination}>
        <Pagination
          page={page}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
};
