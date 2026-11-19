import { useLayoutEffect, useRef, useState } from 'react';
import styles from './LongAnswer.module.scss';
import clsx from 'clsx';
import { SafeAnswer } from '@/entities/question';
import ArrowIcon from '@/shared/images/icons/accordeon.svg?react';
import { SvgIcon } from '@/shared/ui/svg-icon';

type LongAnswerProps = {
  html: string;
};

export const LongAnswer = ({ html }: LongAnswerProps) => {
  const [isLongAnswerExpanded, setIsLongAnswerExpanded] =
    useState<boolean>(false);

  const [canExpand, setCanExpand] = useState(false);
  const answerRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const answer = answerRef.current;

    if (answer) {
      setCanExpand(answer.scrollHeight > answer.clientHeight);
    }
  }, [html]);

  return (
    <section className={styles.answerCard}>
      <h2 className={styles.answerTitle}>Развернутый ответ</h2>
      <div
        ref={answerRef}
        className={clsx(
          styles.longAnswerContent,
          isLongAnswerExpanded && styles.longAnswerExpanded,
        )}
      >
        <div className={styles.answerText}>
          <SafeAnswer html={html} />
        </div>
      </div>

      {canExpand && (
        <div
          className={clsx(
            styles.expandArea,
            isLongAnswerExpanded && styles.expandAreaExpanded,
          )}
        >
          <button
            type="button"
            className={styles.expandButton}
            onClick={() => setIsLongAnswerExpanded((prev) => !prev)}
          >
            <span>{isLongAnswerExpanded ? 'Свернуть' : 'Развернуть'}</span>
            <SvgIcon
              Svg={ArrowIcon}
              className={clsx(
                styles.expandArrow,
                isLongAnswerExpanded && styles.expandArrowExpanded,
              )}
            />
          </button>
        </div>
      )}
    </section>
  );
};
