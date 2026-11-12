import clsx from 'clsx';
import styles from './Pagination.module.scss';
import { getPaginationItems } from './get-pagination-items';
import ArrowSvg from '@/shared/images/icons/arrow-next.svg?react';
import { SvgIcon } from '../svg-icon';

type PaginationProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

export const Pagination = ({
  page,
  totalPages,
  onPageChange,
}: PaginationProps) => {
  if (page > totalPages && page > 1) {
    return (
      <button
        type="button"
        onClick={() => onPageChange(1)}
        className={styles.returnButton}
      >
        На первую страницу
      </button>
    );
  }

  if (totalPages <= 1) {
    return null;
  }

  const pages = getPaginationItems(page, totalPages);

  const list = pages.map((item, index) => {
    if (typeof item === 'number') {
      return (
        <button
          key={item}
          type="button"
          onClick={() => onPageChange(item)}
          className={clsx(styles.page, item === page && styles.current)}
        >
          {item}
        </button>
      );
    } else {
      return <span key={`${index}${item}`}>{item}</span>;
    }
  });

  return (
    <nav className={styles.pagination} aria-label="Пагинация">
      <button
        type="button"
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 1}
        className={styles.arrow}
      >
        <SvgIcon Svg={ArrowSvg} className={styles.arrowBack} size={20} />
      </button>
      {list}
      <button
        type="button"
        onClick={() => onPageChange(page + 1)}
        disabled={page >= totalPages}
        className={styles.arrow}
      >
        <SvgIcon Svg={ArrowSvg} size={20} />
      </button>
    </nav>
  );
};
