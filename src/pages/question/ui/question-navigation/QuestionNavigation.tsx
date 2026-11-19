import { useCollectionQuestionIds } from '@/entities/question';
import { SvgIcon } from '@/shared/ui/svg-icon';
import { useNavigate, useParams, useSearchParams } from 'react-router';
import ArrowIcon from '@/shared/images/icons/accordeon.svg?react';
import styles from './QuestionNavigation.module.scss';

export const QuestionNavigation = () => {
  const { questionId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const id = Number(questionId);
  const collectionId = Number(searchParams.get('collectionId'));

  const specializationFromUrl = Number(searchParams.get('specializationId'));
  const specializationId =
    Number.isSafeInteger(specializationFromUrl) && specializationFromUrl > 0
      ? specializationFromUrl
      : undefined;

  const { data: questionIds = [], isError } = useCollectionQuestionIds({
    collectionId,
    specializationId,
  });

  const currentIndex = questionIds.indexOf(id);
  const previousId =
    currentIndex > 0 ? questionIds[currentIndex - 1] : undefined;

  const nextId = currentIndex >= 0 ? questionIds[currentIndex + 1] : undefined;

  const handleNavigate = (targetId: number | undefined) => {
    if (targetId === undefined) {
      return;
    }
    navigate({
      pathname: `/questions/${targetId}`,
      search: searchParams.toString(),
    });
  };

  return (
    <nav className={styles.navigation} aria-label="Навигация по вопросам">
      <button
        type="button"
        className={styles.button}
        disabled={isError || previousId === undefined}
        onClick={() => handleNavigate(previousId)}
      >
        <SvgIcon Svg={ArrowIcon} className={styles.previousArrow} />
        Предыдущий
      </button>

      <button
        type="button"
        className={styles.button}
        disabled={isError || nextId === undefined}
        onClick={() => handleNavigate(nextId)}
      >
        Следующий
        <SvgIcon Svg={ArrowIcon} className={styles.nextArrow} />
      </button>
    </nav>
  );
};
