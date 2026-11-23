import { Link } from 'react-router';
import styles from './HeaderAuthActions.module.scss';
import { useDisclosure } from '@/shared/lib/use-disclosure';
import {MenuIcon} from '@/shared/ui/icons';
import clsx from 'clsx';
import { SvgIcon } from '@/shared/ui/svg-icon';

export const HeaderAuthActions = () => {
  const { isOpen, toggle, close, containerRef } = useDisclosure<HTMLDivElement>();

  return (
    <div ref={containerRef} className={styles.auth}>
      <button type="button" className={styles.dropdown} onClick={toggle} aria-label="Меню авторизации">
        <SvgIcon Svg={MenuIcon} size={32} />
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
