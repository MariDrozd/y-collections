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
  return (
    <div className={styles.search}>
      <SvgIcon Svg={SearchIcon} className={styles.icon} size={20} />
      <input
        type="search"
        placeholder="Введите запрос..."
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        className={styles.input}
      />
    </div>
  );
};
