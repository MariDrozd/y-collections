import { Outlet, ScrollRestoration } from 'react-router';
import styles from './MainLayout.module.scss';
import { Header } from '@/widgets/header';
import { Footer } from '@/widgets/footer';

export const MainLayout = () => {
  return (
    <div className={styles.layout}>
      <Header />
      <main className={styles.main}>
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  );
};
