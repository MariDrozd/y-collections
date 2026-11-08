import { useSearchParams } from 'react-router';
import { useCollections } from '@/entities/collection';
import styles from './CollectionsPage.module.scss';
import { Pagination } from '@/shared/ui/pagination';
import { useCallback, useMemo, useState } from 'react';
import { CollectionsFilters } from '../CollectionsFilters';
import { CollectionsList } from '../CollectionsList';
import clsx from 'clsx';
import { filterIcon } from '@/shared/images';
import { closeBtn } from '@/shared/images';

export const CollectionsPage = () => {
  const [isFiltersOpen, setIsFiltersOpen] = useState<boolean>(false);

  const [searchParams, setSearchParams] = useSearchParams();
  const pageFromUrl = Number(searchParams.get('page'));
  const page =
    Number.isSafeInteger(pageFromUrl) && pageFromUrl >= 1 ? pageFromUrl : 1;

  const search = searchParams.get('titleOrDescriptionSearch') ?? '';

  const accessFromUrl = searchParams.get('isFree');

  let isFree: boolean | undefined;

  if (accessFromUrl === 'true') {
    isFree = true;
  } else if (accessFromUrl === 'false') {
    isFree = false;
  }

  const specializationsFromUrl = searchParams.get('specializations') ?? '';

  const selectedIds = useMemo(() => {
    return specializationsFromUrl
      .split(',')
      .filter((id) => id.trim() !== '')
      .map((item) => Number(item))
      .filter((itemId) => Number.isSafeInteger(itemId) && itemId > 0);
  }, [specializationsFromUrl]);

  const handleSpecializationsChange = useCallback(
    (ids: number[]) => {
      setSearchParams((prev) => {
        const nextParams = new URLSearchParams(prev);

        if (ids.length > 0) {
          nextParams.set('specializations', ids.join(','));
        } else {
          nextParams.delete('specializations');
        }

        nextParams.set('page', '1');

        return nextParams;
      });
    },
    [setSearchParams],
  );

  const handleAccessChange = useCallback(
    (value: boolean | undefined) => {
      setSearchParams((prev) => {
        const nextParams = new URLSearchParams(prev);

        if (value === undefined) {
          nextParams.delete('isFree');
        } else {
          nextParams.set('isFree', String(value));
        }

        nextParams.set('page', '1');

        return nextParams;
      });
    },
    [setSearchParams],
  );

  const handleSearchChange = useCallback(
    (value: string) => {
      setSearchParams(
        (prev) => {
          const nextParams = new URLSearchParams(prev);

          if (value !== '') {
            nextParams.set('titleOrDescriptionSearch', value);
          } else {
            nextParams.delete('titleOrDescriptionSearch');
          }

          nextParams.set('page', '1');

          return nextParams;
        },
        { replace: true },
      );
    },
    [setSearchParams],
  );

  const {
    isPending,
    isError,
    data: collectionsData,
    error,
  } = useCollections({
    page,
    limit: 10,
    isFree,
    specializations: selectedIds,
    titleOrDescriptionSearch: search || undefined,
  });

  const handlePageChange = (nextPage: number) => {
    setSearchParams((prevParams) => {
      const nextParams = new URLSearchParams(prevParams);
      nextParams.set('page', String(nextPage));

      return nextParams;
    });
  };

  const totalPages = collectionsData
    ? Math.ceil(collectionsData.total / collectionsData.limit)
    : 0;

  return (
    <div className={styles.page}>
      <div className={styles.collections}>
        <div className={styles.titleWrap}>
          <h1 className={styles.title}>Коллекции</h1>
          <button
            type="button"
            onClick={() => setIsFiltersOpen(true)}
            className={styles.filterToggle}
            aria-label="Открыть фильтры"
          >
            <img src={filterIcon} alt="" className={styles.filterIcon} />
          </button>
        </div>

        <CollectionsList
          data={collectionsData}
          isPending={isPending}
          isError={isError}
          error={error}
        />

        {!isPending && !isError && collectionsData && (
          <div className={styles.pagination}>
            <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </div>
      <aside
        className={clsx(
          styles.filtersPanel,
          isFiltersOpen && styles.filtersOpen,
        )}
      >
        <button
          type="button"
          className={styles.filterClose}
          aria-label="Закрыть фильтры"
          onClick={() => setIsFiltersOpen(false)}
        >
          <img src={closeBtn} alt="" />
        </button>
        <CollectionsFilters
          selectedIds={selectedIds}
          onSpecializationsChange={handleSpecializationsChange}
          isFree={isFree}
          onAccessChange={handleAccessChange}
          search={search}
          onSearchChange={handleSearchChange}
        />
      </aside>
    </div>
  );
};
