import { RouterProvider } from 'react-router/dom';
import { router } from './router/router';
import { queryClient } from './query/query-client';
import { QueryClientProvider } from '@tanstack/react-query';

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}

export default App;
