import type { CollectionListItemDto } from '../api/types';
import { getQuestionCountText } from '../lib/format-question-count';
import styles from './CollectionCard.module.scss';
import { StarIcon, QuestionIcon } from '@/shared/ui/icons';
import { SvgIcon } from '@/shared/ui/svg-icon';
import { Link } from 'react-router';
import { ImageWithFallback } from '@/shared/ui/image-with-fallback';

type CollectionCardProps = {
  collection: CollectionListItemDto;
};

export const CollectionCard = ({ collection }: CollectionCardProps) => {
  const tags = Array.from(new Set(collection.keywords));

  return (
    <article className={styles.card}>
      <div className={styles.image}>
        <ImageWithFallback
          src={collection.imageSrc}
          alt={collection.title}
          title={collection.title}
          className={styles.cover}
        />
      </div>

      <div className={styles.content}>
        {tags.length > 0 && (
          <ul className={styles.tags}>
            {tags.map((tag) => (
              <li key={tag} className={styles.tag}>
                {tag}
              </li>
            ))}
          </ul>
        )}
        <h2 className={styles.title}>
          <Link
            to={`/collections/${collection.id}`}
            className={styles.titleLink}
          >
            {collection.title}
          </Link>
        </h2>

        <div className={styles.about}>
          {collection.isFree ? (
            <div>Для всех</div>
          ) : (
            <div className={styles.participant}>
              <span>
                <SvgIcon
                  Svg={StarIcon}
                  size={20}
                  className={styles.purpleStar}
                />
              </span>
              Для участников
            </div>
          )}
          <div className={styles.count}>
            <span>
              <SvgIcon Svg={QuestionIcon} size={20} />
            </span>
            {getQuestionCountText(collection.questionsCount)}
          </div>
        </div>

        {collection.specializations.length > 0 && (
          <ul className={styles.specializations}>
            {collection.specializations.map((specialization) => (
              <li key={specialization.id}>{specialization.title}</li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
};
