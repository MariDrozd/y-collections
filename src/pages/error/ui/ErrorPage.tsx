import { Link } from 'react-router';
import styles from './ErrorPage.module.scss';

export const ErrorPage = () => {
  return (
    <section className={styles.page}>
      <h1 className={styles.title}>Не удалось отобразить страницу</h1>

      <p className={styles.description}>
        Попробуйте обновить страницу или перейти к коллекциям.
      </p>

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.reloadButton}
          onClick={() => window.location.reload()}
        >
          Обновить страницу
        </button>

        <Link to="/collections" className={styles.link}>
          К коллекциям
        </Link>
      </div>
    </section>
  );
};
