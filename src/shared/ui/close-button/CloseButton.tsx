import clsx  from 'clsx';
import  closeBtn  from '@/shared/images/icons/close-button.svg?react';
import styles from './CloseButton.module.scss';
import { SvgIcon } from '../svg-icon';

type CloseButtonProps = {
  label?: string;
  className?: string;
  onClick: () => void;
};

export const CloseButton = ({
  label,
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
      <SvgIcon Svg={closeBtn}  size={20}/>
    </button>
  );
};
