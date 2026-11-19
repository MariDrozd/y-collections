import { Link } from 'react-router';
import styles from './HeaderAuthActions.module.scss';
import { useDisclosure } from '@/shared/lib/use-disclosure';
import {menuIcon} from '@/shared/images';
import clsx from 'clsx';

export const HeaderAuthActions = () => {
  const { isOpen, toggle, close, containerRef } = useDisclosure<HTMLDivElement>();

  return (
    <div ref={containerRef} className={styles.auth}>
      <button type="button" className={styles.dropdown} onClick={toggle}>
        <img src={menuIcon} alt="" aria-label="Меню авторизации" className={styles.burger} />
      </button>

      <div className={clsx(styles.actions, !isOpen && styles.invisible)}>
        <Link to="/coming-soon" className={styles.login} onClick={close}>
          Вход
        </Link>
        <Link to="/coming-soon" className={styles.registration} onClick={close}>
          Регистрация
        </Link>
      </div>
    </div>
  );
};
