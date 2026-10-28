import { Link } from 'react-router';

export const NotFoundPage = () => {
  return (
    <div>
      <h1>Page not found</h1>
      <Link to="/collections">Back to collections</Link>
    </div>
  );
};
