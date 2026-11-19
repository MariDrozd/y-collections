import { useParams } from 'react-router';
import { useCollectionById } from '@/entities/collection';
import { useCollectionQuestions } from '@/entities/question';
import { CollectionQuestionItem } from './collection-question-item/CollectionQuestionItem';
import styles from './CollectionPage.module.scss';
import { CollectionHeader } from './collection-header/CollectionHeader';
import { useState } from 'react';
import { CollectionInfo } from './collection-info/CollectionInfo';
import { Pagination } from '@/shared/ui/pagination';
import { VerticalColumns } from '@/shared/ui/vertival-columns';

import { PromoPanel } from '@/widgets/promo-panel';

export const CollectionPage = () => {
  const { collectionId } = useParams();
  const id = Number(collectionId);
  const isValidId = Number.isSafeInteger(id) && id > 0;
  const [specializationId, setSpecializationId] = useState<number>();
  const [questionsPage, setQuestionsPage] = useState<number>(1);
  const [isInfoOpen, setIsInfoOpen] = useState<boolean>(false);

  const { data: collection, isPending, isError } = useCollectionById(id);
  const questionsQuery = useCollectionQuestions({
    collectionId: id,
    specializationId,
    page: questionsPage,
  });

  const handleSpecializationChange = (nextId: number | undefined) => {
    setSpecializationId(nextId);
    setQuestionsPage(1);
  };

  const questionsResponse = questionsQuery.data;
  const totalQuestionsPages = questionsResponse
    ? Math.ceil(questionsResponse.total / questionsResponse.limit)
    : 0;
  
  const questionSearch = new URLSearchParams({
    collectionId: String(id)
  });

  if (specializationId !== undefined) {
    questionSearch.set('specializationId', String(specializationId))
  }

  if (!isValidId) {
    return <p>Некорректный номер коллекции.</p>;
  }

  if (isPending) {
    return <p>Загрузка коллекции…</p>;
  }

  if (isError) {
    return <p>Не удалось загрузить коллекцию.</p>;
  }

  return (
    <VerticalColumns>
      <>
        <CollectionHeader
          title={collection.title}
          description={collection.description}
          imageSrc={collection.imageSrc}
          onOpenInfo={() => setIsInfoOpen(true)}
        />
        <section className={styles.questionsSection}>
          <h2 className={styles.questionsTitle}>Вопросы</h2>
          {questionsQuery.data?.data.length === 0 && <p>Вопросы не найдены.</p>}

          {questionsQuery.isPending && <p>Загрузка вопросов…</p>}
          {questionsQuery.isError && <p>Не удалось загрузить вопросы.</p>}

          {questionsQuery.data && (
            <ul className={styles.questionsList}>
              {questionsQuery.data.data.map((question) => (
                <CollectionQuestionItem
                  key={question.id}
                  question={question}
                  questionUrl={`/questions/${question.id}?${questionSearch.toString()}`}
                />
              ))}
            </ul>
          )}
          {totalQuestionsPages > 1 && (
            <div className={styles.questionsPagination}>
              <Pagination
                page={questionsPage}
                totalPages={totalQuestionsPages}
                onPageChange={setQuestionsPage}
              />
            </div>
          )}
        </section>
      </>
      <div className={styles.aside}>
        <CollectionInfo
          collection={collection}
          specializationId={specializationId}
          onSpecializationChange={handleSpecializationChange}
          isOpen={isInfoOpen}
          onClose={() => setIsInfoOpen(false)}
        />
        <PromoPanel />
      </div>
    </VerticalColumns>
  );
};
