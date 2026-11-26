import { Link } from 'react-router';
import styles from './Footer.module.scss';
import { companyName } from '@/shared/ui/brand';
import { FigmaIcon } from '@/shared/ui/icons';
import { TelegramIcon } from '@/shared/ui/icons';
import { YoutubeIcon } from '@/shared/ui/icons';
import { TiktokIcon } from '@/shared/ui/icons';
import { GithubIcon } from '@/shared/ui/icons';
import { SvgIcon } from '@/shared/ui/svg-icon';
import { brandInformation } from '../config/brand-info';

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.logo}>
        <img src={companyName} alt="YeaHub" />
      </div>

      <div>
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
          <Link to="/coming-soon">
            <SvgIcon Svg={FigmaIcon} className={styles.socialIcon} />
          </Link>
          <Link to="/coming-soon">
            <SvgIcon Svg={TelegramIcon} className={styles.socialIcon} />
          </Link>
          <Link to="/coming-soon">
            <SvgIcon Svg={YoutubeIcon} className={styles.socialIcon} />
          </Link>
          <Link to="/coming-soon">
            <SvgIcon Svg={TiktokIcon} className={styles.socialIcon} />
          </Link>
          <Link to="/coming-soon">
            <SvgIcon Svg={GithubIcon} className={styles.socialIcon} />
          </Link>
        </div>
      </div>
    </footer>
  );
};
