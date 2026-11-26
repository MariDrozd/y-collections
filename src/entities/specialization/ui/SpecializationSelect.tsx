import { memo, useState } from 'react';
import type { SpecializationDto } from '../api/types';
import styles from './SpecializationSelect.module.scss';
import clsx from 'clsx';

type SpecializationSelectProps = {
  items: SpecializationDto[];
  selectedIds: number[];
  onChange: (ids: number[]) => void;
};

export const SpecializationsSelect = memo(
  ({ items, selectedIds, onChange }: SpecializationSelectProps) => {
    const [showAll, setShowAll] = useState<boolean>(false);

    const handleToggle = (id: number) => {
      const addedIds = selectedIds.includes(id)
        ? selectedIds.filter((selectedId) => selectedId !== id)
        : [...selectedIds, id];

      onChange(addedIds);
    };

    const visibleItems = showAll
      ? items
      : items.filter(
          (item, index) => index < 3 || selectedIds.includes(item.id),
        );

    const hasHiddenItems = visibleItems.length < items.length;

    return (
      <>
        <div className={styles.options}>
          {visibleItems.map((specialization) => (
            <button
              type="button"
              key={specialization.id}
              onClick={() => handleToggle(specialization.id)}
              className={clsx(
                styles.option,
                selectedIds.includes(specialization.id) && styles.selected,
              )}
            >
              {specialization.title}
            </button>
          ))}
        </div>
        {(showAll || hasHiddenItems) && (
          <button
            type="button"
            className={styles.toggle}
            onClick={() => setShowAll((prev) => !prev)}
          >
            {showAll ? 'Свернуть' : 'Посмотреть все'}
          </button>
        )}
      </>
    );
  },
);
