import { SafeAnswer, useQuestion } from '@/entities/question';
import { IntroWrapper } from '@/shared/ui/intro-wrapper';
import { VerticalColumns } from '@/shared/ui/vertival-columns';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import diplomaIcon from '@/shared/images/icons/diploma.svg?react';
import { SvgIcon } from '@/shared/ui/svg-icon';
import styles from './QuestionPage.module.scss';
import { PromoPanel } from '@/widgets/promo-panel';
import { QuestionNavigation } from './question-navigation/QuestionNavigation';
import { LongAnswer } from './long-answer/LongAnswer';
import { QuestionInfo } from './question-info/QuestionInfo';
import ArrowIcon from '@/shared/images/icons/accordeon.svg?react';

export const QuestionPage = () => {
  const { questionId } = useParams();
  const navigate = useNavigate();

  const [isInfoOpen, setIsInfoOpen] = useState<boolean>(false);

  const id = Number(questionId);
  const isValidId = Number.isSafeInteger(id) && id > 0;

  const { data: question, isPending, isError } = useQuestion(id);

  const handleOpenInfo = () => {
    setIsInfoOpen(true);
  };

  if (!isValidId) {
    return <p>Некорректный номер вопроса.</p>;
  }

  if (isPending) {
    return <p>Загрузка вопроса...</p>;
  }

  if (isError) {
    return <p>Не удалось загрузить вопрос.</p>;
  }

  return (
    <VerticalColumns>
      <div className={styles.mainColumn}>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className={styles.backButton}
        >
          <SvgIcon Svg={ArrowIcon} className={styles.backArrow} />
          <span className={styles.backLabel}>Назад</span>
        </button>
        <IntroWrapper
          title={question.title}
          description={question.description}
          imageSrc={question.imageSrc}
          onActionClick={handleOpenInfo}
          icon={
            <span className={styles.diplomaFrame}>
            <SvgIcon Svg={diplomaIcon} className={styles.diplomaIcon} />
              </span>
          }
          btnLabel="Открыть информацию о вопросе"
        />

        <QuestionNavigation />

        <section className={styles.answerCard}>
          <h2 className={styles.answerTitle}>Краткий ответ</h2>
          <SafeAnswer html={question.shortAnswer} />
        </section>
        <LongAnswer key={question.id} html={question.longAnswer} />
      </div>

      <div className={styles.aside}>
        <QuestionInfo
          question={question}
          isOpen={isInfoOpen}
          onClose={() => setIsInfoOpen(false)}
        />

        <PromoPanel />
      </div>
    </VerticalColumns>
  );
};
