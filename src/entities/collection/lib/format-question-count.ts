type PluralForms = Record<Intl.LDMLPluralRule, string>;

const questionWords: PluralForms = {
  zero: 'вопросов',
  one: 'вопрос',
  two: 'вопроса',
  few: 'вопроса',
  many: 'вопросов',
  other: 'вопросов',
};

const pr = new Intl.PluralRules('ru-RU');

export const getQuestionCountText = (count: number): string => {
  const rule = pr.select(count);

  return `${count} ${questionWords[rule]}`;
};
