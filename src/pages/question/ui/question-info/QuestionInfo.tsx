import type { QuestionDto } from '@/entities/question';
import styles from './QuestionInfo.module.scss';
import { CloseButton } from '@/shared/ui/close-button';
import { clsx } from 'clsx';
import { ImageWithFallback } from '@/shared/ui/image-with-fallback';

type QuestionInfoProps = {
  question: QuestionDto;
  isOpen: boolean;
  onClose: () => void;
};

export const QuestionInfo = ({
  question,
  isOpen,
  onClose,
}: QuestionInfoProps) => {
  return (
    <aside className={clsx(styles.info, isOpen && styles.infoOpen)}>
      <CloseButton
        label="Закрыть информацию о вопросе"
        className={styles.closeButton}
        onClick={onClose}
      />
      <div className={styles.content}>
        <div className={styles.group}>
          <p className={styles.label}>Уровень</p>
          <div className={styles.stats}>
            <span className={styles.stat}>
              Сложность{' '}
              <span className={styles.statValue}>{question.complexity}</span>
            </span>

            <span className={styles.stat}>
              Рейтинг
              <span className={styles.statValue}>{question.rate}</span>
            </span>
          </div>
        </div>

        {question.questionSkills.length > 0 && (
          <div className={styles.group}>
            <p className={styles.label}>Навыки</p>
            <ul className={styles.skills}>
              {question.questionSkills.map((skill) => (
                <li key={skill.id} className={styles.skill}>
                  <ImageWithFallback
                    title={skill.title}
                    src={skill.imageSrc}
                    className={styles.skillImage}
                    fallback={<></>}
                  />
                  <span>{skill.title}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className={styles.bottomContent}>
          {question.keywords.length > 0 && (
            <div className={styles.group}>
              <p className={styles.label}>Ключевые слова</p>
              <ul className={styles.keywords}>
                {question.keywords.map((keyword) => (
                  <li key={keyword}>
                    {keyword.startsWith('#') ? keyword : `#${keyword}`}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {question.createdBy && (
            <p className={styles.author}>
              Автор:{' '}
              <span className={styles.authorName}>
                {question.createdBy.username}
              </span>
            </p>
          )}
        </div>
      </div>
    </aside>
  );
};
