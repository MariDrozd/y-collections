import { filterIcon } from '@/shared/images';

type OpenPanelButtonProps = {
  label?: string;
  onClick: () => void;
  className?: string;
};

export const OpenPanelButton = ({
  label,
  onClick,
  className,
}: OpenPanelButtonProps) => (
  <button
    type="button"
    className={className}
    aria-label={label}
    onClick={onClick}
  >
    <img src={filterIcon} alt="" width={36} height={36} />
  </button>
);