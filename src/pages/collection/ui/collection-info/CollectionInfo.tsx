import clsx from 'clsx';
import { CloseButton } from '@/shared/ui/close-button';
import { ImageWithFallback } from '@/shared/ui/image-with-fallback';
import styles from './CollectionInfo.module.scss';
import type { CollectionListItemDto } from '@/entities/collection';
import { SpecializationsSelect } from '@/entities/specialization';
import { TelegramIcon } from '@/shared/ui/icons';
import { SvgIcon } from '@/shared/ui/svg-icon';
import { Link } from 'react-router';

type CollectionInfoProps = {
  collection: CollectionListItemDto;
  specializationId?: number;
  onSpecializationChange: (id: number | undefined) => void;
  isOpen: boolean;
  onClose: () => void;
};

export const CollectionInfo = ({
  collection,
  specializationId,
  onSpecializationChange,
  isOpen,
  onClose,
}: CollectionInfoProps) => {
  const { isFree, company, questionsCount, keywords, createdBy } = collection;

  const selectedIds = specializationId === undefined ? [] : [specializationId];

  const handleSpecializationChange = (ids: number[]) => {
    const newId = ids.at(-1);
    onSpecializationChange(newId);
  };

  return (
    <aside
      aria-label="Сведения о коллекции"
      className={clsx(styles.panel, isOpen && styles.panelOpen)}
    >
      <CloseButton
        className={styles.closeButton}
        label="Закрыть сведения о коллекции"
        onClick={onClose}
      />
      <div className={styles.content}>
        {collection.specializations.length > 0 && (
          <div className={styles.group}>
            <div className={styles.label}>Специализация</div>

            <SpecializationsSelect
              items={collection.specializations}
              selectedIds={selectedIds}
              onChange={handleSpecializationChange}
            />
          </div>
        )}
        <div className={styles.group}>
          <div className={styles.label}>Доступ</div>
          <div className={styles.tag}>
            {isFree ? 'Для всех' : 'Для участников'}
          </div>
        </div>
        {company && (
          <div className={styles.group}>
            <div className={styles.label}>Компания</div>

            <div className={clsx(styles.tag, styles.company)}>
              <ImageWithFallback
                src={company.imageSrc}
                alt=""
                title={company.title}
                className={styles.companyLogo}
                fallback={<></>}
              />
              <span className={styles.companyTitle}>{company.title}</span>
            </div>
          </div>
        )}
        <div className={styles.group}>
          <div className={styles.label}>Количество вопросов</div>
          <div className={styles.count}>{questionsCount}</div>
        </div>
        {keywords.length > 0 && (
          <div className={styles.group}>
            <div className={styles.label}>Ключевые слова</div>

            <ul className={styles.tags}>
              {keywords.map((keyword) => (
                <li key={keyword} className={styles.keyword}>
                  {keyword.startsWith('#') ? keyword : `#${keyword}`}
                </li>
              ))}
            </ul>
          </div>
        )}
        {createdBy && (
          <p className={styles.label}>
            Автор: <span className={styles.author}>{createdBy.username}</span>
          </p>
        )}

        <div className={styles.promo}>
          <SvgIcon Svg={TelegramIcon} className={styles.tgIcon} />
          <p>
            Подпишись на наш канал в <Link to="/coming-soon">Telegram</Link>
          </p>
        </div>
      </div>
    </aside>
  );
};
