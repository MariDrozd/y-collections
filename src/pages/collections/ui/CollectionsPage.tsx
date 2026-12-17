import { useSearchParams } from 'react-router';
import { useCollections } from '@/entities/collection';
import styles from './CollectionsPage.module.scss';
import { Pagination } from '@/shared/ui/pagination';
import { useCallback, useMemo, useState } from 'react';
import { CollectionsFilters } from './collections-filters/CollectionsFilters';
import { CollectionsList } from './collections-list/CollectionsList';
import clsx from 'clsx';
import { CloseButton } from '@/shared/ui/close-button';
import { VerticalColumns } from '@/shared/ui/vertical-columns';
import { OpenPanelButton } from '@/shared/ui/open-panel-button';
import { SvgIcon } from '@/shared/ui/svg-icon';
import { FilterIcon } from '@/shared/ui/icons';
import { useDebounce } from '@/shared/lib/use-debounce';

export const CollectionsPage = () => {
  const [isFiltersOpen, setIsFiltersOpen] = useState<boolean>(false);

  const [searchParams, setSearchParams] = useSearchParams();
  const pageFromUrl = Number(searchParams.get('page'));
  const page =
    Number.isSafeInteger(pageFromUrl) && pageFromUrl >= 1 ? pageFromUrl : 1;

  const search = searchParams.get('titleOrDescriptionSearch') ?? '';
  const debouncedSearch = useDebounce(search, 600);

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
        {
          replace: true,
          preventScrollReset: true,
          flushSync: true,
        },
      );
    },
    [setSearchParams],
  );

  const {
    isPending,
    isError,
    isPlaceholderData,
    data: collectionsData,
    error,
  } = useCollections({
    page,
    limit: 10,
    isFree,
    specializations: selectedIds,
    titleOrDescriptionSearch: debouncedSearch.trim() || undefined,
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
    <VerticalColumns>
      <div className={styles.collections}>
        <div className={styles.titleWrap}>
          <h1 className={styles.title}>Коллекции</h1>
          <OpenPanelButton
            onClick={() => setIsFiltersOpen(true)}
            className={styles.filterToggle}
            label="Открыть фильтры"
            icon={<SvgIcon Svg={FilterIcon} className={styles.filterIcon} />}
          />
        </div>
        <div
          className={clsx(
            styles.list,
            isPlaceholderData && styles.listUpdating,
          )}
        >
          <CollectionsList
            data={collectionsData}
            isPending={isPending}
            isError={isError}
            error={error}
          />
        </div>

        {!isPending && !isError && collectionsData && (
          <div className={styles.pagination}>
            <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={handlePageChange}
              disabled={isPlaceholderData}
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
        <CloseButton
          className={styles.filterClose}
          label="Закрыть фильтры"
          onClick={() => setIsFiltersOpen(false)}
        />
        <CollectionsFilters
          selectedIds={selectedIds}
          onSpecializationsChange={handleSpecializationsChange}
          isFree={isFree}
          onAccessChange={handleAccessChange}
          search={search}
          onSearchChange={handleSearchChange}
        />
      </aside>
    </VerticalColumns>
  );
};
