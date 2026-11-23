import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import styles from './CollectionsSearch.module.scss';
import { SearchIcon } from '@/shared/ui/icons';
import { SvgIcon } from '@/shared/ui/svg-icon';

type CollectionsSearchProps = {
  search: string;
  onSearchChange: (value: string) => void;
};

export const CollectionsSearch = ({
  search,
  onSearchChange,
}: CollectionsSearchProps) => {
  const location = useLocation();
  const [currentSearch, setCurrentSearch] = useState({
    value: search,
    locationKey: location.key,
  });
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const inputSearch =
    currentSearch.locationKey === location.key ? currentSearch.value : search;

  const handleChange = (value: string) => {
    setCurrentSearch({
      value,
      locationKey: location.key,
    });

    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
    }

    timerRef.current = setTimeout(() => {
      timerRef.current = null;

      const nextSearch = value.trim();

      if (nextSearch !== search) {
        onSearchChange(nextSearch);
      }
    }, 400);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [location.key]);

  return (
    <div className={styles.search}>
      <SvgIcon Svg={SearchIcon} className={styles.icon} size={20} />
      <input
        type="search"
        placeholder="Введите запрос..."
        value={inputSearch}
        onChange={(event) => handleChange(event.target.value)}
        className={styles.input}
      />
    </div>
  );
};
