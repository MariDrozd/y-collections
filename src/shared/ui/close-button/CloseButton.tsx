import clsx from 'clsx';
import { CloseIcon } from '@/shared/ui/icons';
import styles from './CloseButton.module.scss';
import { SvgIcon } from '../svg-icon';

type CloseButtonProps = {
  label?: string;
  className?: string;
  onClick: () => void;
};

export const CloseButton = ({
  label = 'Закрыть',
  className,
  onClick,
}: CloseButtonProps) => {
  return (
    <button
      type="button"
      className={clsx(styles.button, className)}
      aria-label={label}
      onClick={onClick}
    >
      <SvgIcon Svg={CloseIcon} size={20} className={styles.icon} />
    </button>
  );
};
