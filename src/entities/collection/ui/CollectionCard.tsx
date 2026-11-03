import { useState } from 'react';
import type { CollectionListItemDto } from '../api/types';
import { getQuestionCountText } from '../lib/format-question-count';
import styles from './CollectionCard.module.scss';
import { starIcon } from '@/shared/images';
import { questionMark } from '@/shared/images';

type CollectionCardProps = {
  collection: CollectionListItemDto;
};

export const CollectionCard = ({ collection }: CollectionCardProps) => {
	const [failedImageSrc, setFailedImageSrc] = useState<string | null>(null);
  const tags = Array.from(new Set(collection.keywords));

  return (
    <article className={styles.card}>
      <div className={styles.image}>
				{collection.imageSrc && collection.imageSrc !== failedImageSrc
					? (
						<img
							src={collection.imageSrc}
							alt={collection.title}
							onError={() => setFailedImageSrc(collection.imageSrc)}
						/>
        ) : (
          <div className={styles.name}>{collection.title}</div>
        )}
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
				<h2 className={styles.title}>{collection.title}</h2>

        <div className={styles.about}>
          {collection.isFree ? (
            <div className={styles.all}>Для всех</div>
          ) : (
            <div className={styles.participant}>
              <span>
                <img src={starIcon} alt="" />
              </span>
              Для участников
            </div>
          )}
          <div className={styles.count}><span>
                <img src={questionMark} alt="" />
              </span>{getQuestionCountText(collection.questionsCount)}</div>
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
