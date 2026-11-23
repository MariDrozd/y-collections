import { Link } from 'react-router';
import styles from './Header.module.scss';
import {logo} from '@/shared/ui/brand';
import { HeaderNavigationList } from './header-navigation-list/HeaderNavigationList';
import { HeaderAuthActions } from './header-auth-actions/HeaderAuthActions';

export const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.navigation}>
          <Link to="/collections" className={styles.logo}>
            <img src={logo} alt="YeaHub" width={172} height={33} />
          </Link>
          <HeaderNavigationList />
        </div>
        <div>
          <HeaderAuthActions />
        </div>
      </div>
    </header>
  );
};
