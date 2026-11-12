import { Link } from 'react-router';
import styles from './Footer.module.scss';
import {
  companyName,
  figmaIcon,
  telegramIcon,
  youTubeIcon,
  tikTokIcon,
  gitHubIcon,
} from '@/shared/images';
import { brandInformation } from '../config/brand-info';

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.logo}>
        <img src={companyName} alt="YeaHub" />
      </div>

      <div className={styles.description}>
        <div className={styles.slogan}>{brandInformation.slogan}</div>
        <div className={styles.info}>{brandInformation.description}</div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.company}>
          <div>{brandInformation.company}</div>
          <Link to="/coming-soon" className={styles.docs}>
            Документы
          </Link>
        </div>

        <div className={styles.contacts}>{brandInformation.contactInfo}</div>
        <div className={styles.links}>
          <a href="">
            <img src={figmaIcon} alt="Figma" />
          </a>
          <a href="">
            <img src={telegramIcon} alt="Telegram" />
          </a>
          <a href="">
            <img src={youTubeIcon} alt="YouTube" />
          </a>
          <a href="">
            <img src={tikTokIcon} alt="TikTok" />
          </a>
          <a href="">
            <img src={gitHubIcon} alt="GitHub" />
          </a>
        </div>
      </div>
    </footer>
  );
};
