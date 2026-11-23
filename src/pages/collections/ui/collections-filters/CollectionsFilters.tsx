import {
  SpecializationsSelect,
  useSpecializations,
} from '@/entities/specialization';
import { memo } from 'react';
import styles from './CollectionsFilters.module.scss';
import { CollectionsSearch } from '../collections-search/CollectionsSearch';
import clsx from 'clsx';
import {StarIcon} from '@/shared/ui/icons';
import { SvgIcon } from '@/shared/ui/svg-icon';

type CollectionsFiltersProps = {
  selectedIds: number[];
  isFree: boolean | undefined;
  search: string;
  onSpecializationsChange: (ids: number[]) => void;
  onAccessChange: (value: boolean | undefined) => void;
  onSearchChange: (value: string) => void;
};

export const CollectionsFilters = memo(
  ({
    selectedIds,
    isFree,
    search,
    onSpecializationsChange,
    onAccessChange,
    onSearchChange,
  }: CollectionsFiltersProps) => {
    const { data, isPending, isError } = useSpecializations();

    return (
      <div className={styles.filtersContent}>
        <CollectionsSearch search={search} onSearchChange={onSearchChange} />

        <div className={styles.specializationsWrap}>
          <h2 className={styles.title}>Специализация</h2>

          {isPending && <p>Загрузка специализаций…</p>}

          {isError && <p>Не удалось загрузить специализации.</p>}

          {data && (
            <SpecializationsSelect
              items={data}
              selectedIds={selectedIds}
              onChange={onSpecializationsChange}
            />
          )}
        </div>

        <div className={styles.accessWrap}>
          <h2 className={styles.title}>Доступ</h2>
          <div className={styles.options}>
            <button
              type="button"
              onClick={() =>
                onAccessChange(isFree === false ? undefined : false)
              }
              className={clsx(
                styles.access,
                isFree === false && styles.selected,
              )}
            >
              <SvgIcon
                Svg={StarIcon}
                size={30}
                className={styles.accessIcon}
              />
              Для участников
            </button>

            <button
              type="button"
              onClick={() => onAccessChange(isFree === true ? undefined : true)}
              className={clsx(
                styles.access,
                isFree === true && styles.selected,
              )}
            >
              Для всех
            </button>
          </div>
        </div>
      </div>
    );
  },
);
