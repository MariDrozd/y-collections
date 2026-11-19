import { ImageWithFallback } from '@/shared/ui/image-with-fallback';
import { OpenPanelButton } from '@/shared/ui/open-panel-button';
import styles from './IntroWrapper.module.scss';
import type { ReactNode } from 'react';

type IntroWrapperProps = {
  title: string;
  description: string;
  imageSrc?: string | null;
  onActionClick: () => void;
	icon: ReactNode;
	btnLabel: string;
};

export const IntroWrapper = ({
  title,
  description,
  imageSrc,
	onActionClick,
	icon,
	btnLabel
}: IntroWrapperProps) => {
  return (
    <div className={styles.intro}>
      <div className={styles.introImage}>
        <ImageWithFallback
          src={imageSrc}
          alt={title}
          title={title}
          className={styles.cover}
        />
      </div>

      <div className={styles.info}>
        <div className={styles.titleRow}>
          <h1 className={styles.title}>{title}</h1>
          <OpenPanelButton
            className={styles.infoToggle}
            label={btnLabel}
            onClick={onActionClick}
            icon={icon}
          />
        </div>
        <div className={styles.description}>{description}</div>
      </div>
    </div>
  );
};
