import { createBrowserRouter, Navigate, Outlet } from 'react-router';
import { MainLayout } from '../layouts';
import { CollectionsPage } from '@/pages/collections';
import { CollectionPage } from '@/pages/collection';
import { QuestionPage } from '@/pages/question';
import { NotFoundPage } from '@/pages/not-found';
import { ComingSoonPage } from '@/pages/coming-soon';
import { ErrorPage } from '@/pages/error';

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        element: <Outlet />,
        errorElement: <ErrorPage />,
        children: [
          {
            index: true,
            element: <Navigate to="/collections" replace />,
          },
          {
            path: 'collections',
            element: <CollectionsPage />,
          },
          {
            path: 'collections/:collectionId',
            element: <CollectionPage />,
          },
          {
            path: 'questions/:questionId',
            element: <QuestionPage />,
          },
          {
            path: 'coming-soon',
            element: <ComingSoonPage />,
          },
          {
            path: '*',
            element: <NotFoundPage />,
          },
        ],
      },
    ],
  },
]);
