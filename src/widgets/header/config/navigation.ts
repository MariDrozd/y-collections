export type NavigationItem = {
  id: string;
  label: string;
  to: string;
};

export const navigationItems: NavigationItem[] = [
  {
    id: 'questions',
    label: 'База вопросов',
    to: '/coming-soon',
  },
  {
    id: 'trainer',
    label: 'Тренажёр',
    to: '/coming-soon',
  },
  {
    id: 'materials',
    label: 'Материалы',
    to: '/coming-soon',
  },
  {
    id: 'skills',
    label: 'Навыки (hh)',
    to: '/coming-soon',
  },
];
