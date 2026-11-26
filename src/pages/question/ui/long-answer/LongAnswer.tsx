import { useLayoutEffect, useRef, useState } from 'react';
import styles from './LongAnswer.module.scss';
import clsx from 'clsx';
import { SafeAnswer } from '@/entities/question';
import { ArrowDownIcon } from '@/shared/ui/icons';
import { SvgIcon } from '@/shared/ui/svg-icon';

type LongAnswerProps = {
  html: string;
};

export const LongAnswer = ({ html }: LongAnswerProps) => {
  const [isLongAnswerExpanded, setIsLongAnswerExpanded] =
    useState<boolean>(false);

  const [canExpand, setCanExpand] = useState(false);
  const answerRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const answer = answerRef.current;
    const text = textRef.current;

    if (!answer || !text) {
      return;
    }

    const checkHeight = () => {
      const collapsedHeight = Number.parseFloat(
        getComputedStyle(answer).getPropertyValue('--collapsed-height'),
      );

      setCanExpand(text.scrollHeight > collapsedHeight);
    };

    checkHeight();

    const observer = new ResizeObserver(checkHeight);
    observer.observe(text);

    return () => observer.disconnect();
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
        <div className={styles.answerText} ref={textRef}>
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
              Svg={ArrowDownIcon}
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
