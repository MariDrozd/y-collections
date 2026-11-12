import { ShortAnswer, type QuestionDto } from '@/entities/question';
import { Link } from 'react-router';
import styles from './CollectionQuestionItem.module.scss';
import { dotIcon, accordionIcon } from '@/shared/images';
import detailsIcon from '@/shared/images/icons/more.svg?react'
import { useState } from 'react';
import clsx from 'clsx';
import { SvgIcon } from '@/shared/ui/svg-icon';

type CollectionQuestionItemProps = {
  question: QuestionDto;
};

export const CollectionQuestionItem = ({
  question,
}: CollectionQuestionItemProps) => {
  const [isActionsOpen, setIsActionsOpen] = useState<boolean>(false);
  const [isQuestionOpen, setIsQuestionOpen] = useState<boolean>(false);
  const questionUrl = `/questions/${question.id}`;

  return (
    <>
      <li>
        <details
					className={styles.question}
					open={isQuestionOpen}
          onToggle={(event) => setIsQuestionOpen(event.currentTarget.open)}
        >
          <summary
            className={clsx(
              styles.summary,
              isQuestionOpen && styles.summaryOpen,
            )}
          >
            <img src={dotIcon} alt="" className={styles.dot} />
            <span>{question.title}</span>
            <img
              src={accordionIcon}
              alt=""
              className={clsx(
                styles.accordeon,
                isQuestionOpen && styles.accordeonOpen,
              )}
            />
          </summary>

          <div className={styles.content}>
            <div className={styles.stats}>
              <span className={styles.stat}>
                Рейтинг:{' '}
                <span className={styles.statValue}>{question.rate}</span>
              </span>

              <span className={styles.stat}>
                Сложность:{' '}
                <span className={styles.statValue}>{question.complexity}</span>
              </span>

              <div className={styles.desktopActions}>
                <button
                  className={styles.actionsButton}
                  type="button"
                  aria-label="Действия с вопросом"
                  onClick={() => setIsActionsOpen((open) => !open)}
                >
                  <SvgIcon Svg={detailsIcon} />
                </button>

                {isActionsOpen && (
                  <Link className={styles.desktopMoreLink} to={questionUrl}>
                    Подробнее...
                  </Link>
                )}
              </div>
            </div>

            {question.imageSrc && (
              <img
                className={styles.questionImage}
                src={question.imageSrc}
                alt="Иллюстрация к вопросу"
              />
            )}

            <div className={styles.answer}>
              <ShortAnswer html={question.shortAnswer} />
            </div>

            <Link className={styles.mobileMoreLink} to={questionUrl}>
              Подробнее <span aria-hidden="true">→</span>
            </Link>
          </div>
        </details>
      </li>
    </>
  );
};
