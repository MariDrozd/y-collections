import type { ReactNode } from 'react';


type OpenPanelButtonProps = {
  label: string;
  onClick: () => void;
  className?: string;
  icon: ReactNode;
};

export const OpenPanelButton = ({
  label,
  onClick,
  className,
  icon
}: OpenPanelButtonProps) => (
  <button
    type="button"
    className={className}
    aria-label={label}
    onClick={onClick}
  >
    {icon}
  </button>
);