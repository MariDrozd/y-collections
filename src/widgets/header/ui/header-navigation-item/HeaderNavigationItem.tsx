import { Link } from 'react-router';
import type { NavigationItem } from '../../config/navigation';
import styles from './HeaderNavigationItem.module.scss';

type HeaderNavigationItemProps = {
  item: NavigationItem;
  onNavigate?: () => void;
};

export const HeaderNavigationItem = ({
  item,
  onNavigate,
}: HeaderNavigationItemProps) => {
  return (
    <li>
      <Link to={item.to} className={styles.link} onClick={onNavigate}>
        {item.label}
      </Link>
    </li>
  );
};
