import { navigationItems } from '../../config/navigation';
import { HeaderNavigationItem } from '../HeaderNavigationItem';
import styles from './HeaderNavigationList.module.scss';
import clsx from 'clsx';
import {arrowDown} from '@/shared/images';
import { useDisclosure } from '@/shared/lib/use-disclosure';

export const HeaderNavigationList = () => {

  const { isOpen, toggle, close, containerRef } = useDisclosure();

  return (
    <nav ref={containerRef} className={styles.navigation}>
      <button
        type="button"
        className={styles.dropdown}
        onClick={toggle}
      >
        Подготовка

          <img
            src={arrowDown}
            alt=""
            className={clsx(styles.arrow, isOpen && styles.reverse)}
          />

      </button>
      <ul className={clsx(styles.menu, !isOpen && styles.invisible)}>
        {navigationItems.map((item) => (
          <HeaderNavigationItem
            key={item.id}
            item={item}
            onNavigate={close}
          />
        ))}
      </ul>
    </nav>
  );
};
