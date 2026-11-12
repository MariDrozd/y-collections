import { ImageWithFallback } from '@/shared/ui/image-with-fallback';
import { OpenPanelButton } from '@/shared/ui/open-panel-button';
import styles from './CollectionHeader.module.scss';

type CollectionHeaderProps = {
  title: string;
  description: string;
  imageSrc?: string | null;
  onOpenInfo: () => void;
};

export const CollectionHeader = ({
  title,
  description,
  imageSrc,
  onOpenInfo,
}: CollectionHeaderProps) => {
  return (
    <div className={styles.collectionHeader}>
      <div className={styles.collectionImage}>
        <ImageWithFallback
          src={imageSrc}
          alt={title}
          title={title}
          className={styles.cover}
        />
      </div>

      <div className={styles.collectionIntro}>
        <div className={styles.titleRow}>
          <h1 className={styles.collectionTitle}>{title}</h1>
          <OpenPanelButton
            className={styles.infoToggle}
            label="Открыть сведения о коллекции"
            onClick={onOpenInfo}
          />
        </div>
        <div className={styles.collectionDescription}>{description}</div>
      </div>
    </div>
  );
};
