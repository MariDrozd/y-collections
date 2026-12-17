import clsx from 'clsx';
import { useParams, useSearchParams } from 'react-router';
import { useCollectionById } from '@/entities/collection';
import { useCollectionQuestions } from '@/entities/question';
import { CollectionQuestionItem } from './collection-question-item/CollectionQuestionItem';
import styles from './CollectionPage.module.scss';
import { CollectionHeader } from './collection-header/CollectionHeader';
import { useState } from 'react';
import { CollectionInfo } from './collection-info/CollectionInfo';
import { Pagination } from '@/shared/ui/pagination';
import { VerticalColumns } from '@/shared/ui/vertical-columns';

import { PromoPanel } from '@/widgets/promo-panel';

export const CollectionPage = () => {
  const { collectionId } = useParams();
  const id = Number(collectionId);
  const isValidId = Number.isSafeInteger(id) && id > 0;
  const [isInfoOpen, setIsInfoOpen] = useState<boolean>(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const pageFromUrl = Number(searchParams.get('page'));
  const questionsPage =
    Number.isSafeInteger(pageFromUrl) && pageFromUrl > 0 ? pageFromUrl : 1;

  const specializationFromUrl = Number(searchParams.get('specializationId'));

  const specializationId =
    Number.isSafeInteger(specializationFromUrl) && specializationFromUrl > 0
      ? specializationFromUrl
      : undefined;

  const { data: collection, isPending, isError } = useCollectionById(id);
  const questionsQuery = useCollectionQuestions({
    collectionId: id,
    specializationId,
    page: questionsPage,
  });

  const handleSpecializationChange = (nextId: number | undefined) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);

      if (nextId === undefined) {
        next.delete('specializationId');
      } else {
        next.set('specializationId', String(nextId));
      }

      next.set('page', '1');

      return next;
    });
  };

  const handlePageChange = (nextPage: number) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set('page', String(nextPage));

      return next;
    });
  };

  const questionsResponse = questionsQuery.data;
  const totalQuestionsPages = questionsResponse
    ? Math.ceil(questionsResponse.total / questionsResponse.limit)
    : 0;

  const questionSearch = new URLSearchParams({
    collectionId: String(id),
  });

  if (specializationId !== undefined) {
    questionSearch.set('specializationId', String(specializationId));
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
            <ul
              className={clsx(
                styles.questionsList,
                questionsQuery.isPlaceholderData && styles.questionsUpdating,
              )}
            >
              {questionsQuery.data.data.map((question) => (
                <CollectionQuestionItem
                  key={question.id}
                  question={question}
                  questionUrl={`/questions/${question.id}?${questionSearch.toString()}`}
                />
              ))}
            </ul>
          )}
          {questionsQuery.isSuccess && (
            <div className={styles.questionsPagination}>
              <Pagination
                page={questionsPage}
                totalPages={totalQuestionsPages}
                onPageChange={handlePageChange}
                disabled={questionsQuery.isPlaceholderData}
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
