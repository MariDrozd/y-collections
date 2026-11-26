import { Link } from 'react-router';
import { ImageWithFallback } from '@/shared/ui/image-with-fallback';
import styles from './PromoPanel.module.scss';
import { SvgIcon } from '@/shared/ui/svg-icon';
import type { ComponentType, SVGProps } from 'react';
import avatar from './foto.jpg';
import { TelegramIcon } from '@/shared/ui/icons';
import { YoutubeIcon } from '@/shared/ui/icons';
import { ProfileIcon } from '@/shared/ui/icons';

const name: string = 'Руслан Кунец';

type ProfileLink = {
  label: string;
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  iconClassName?: string;
};

const links: ProfileLink[] = [
  {
    label: 'Telegram',
    href: '/coming-soon',
    icon: TelegramIcon,
    iconClassName: styles.purplePath,
  },
  {
    label: 'YouTube',
    href: '/coming-soon',
    icon: YoutubeIcon,
    iconClassName: styles.purplePath,
  },
  {
    label: 'Профиль',
    href: '/coming-soon',
    icon: ProfileIcon,
  },
];

export const PromoPanel = () => {
  return (
    <div className={styles.promo}>
      <div className={styles.profile}>
        <ImageWithFallback
          src={avatar}
          alt=""
          title={name}
          className={styles.avatar}
          fallback={<span className={styles.avatar} aria-hidden="true" />}
        />

        <div className={styles.profileInfo}>
          <p className={styles.name}>{name}</p>
          <p className={styles.role}>Python Guru</p>
        </div>
      </div>

      <p className={styles.description}>
        Guru — это эксперты YeaHub, которые помогают развивать комьюнити.
      </p>

      <ul className={styles.socialLinks}>
        {links.map(({ label, href, icon, iconClassName }) => (
          <li key={label}>
            <Link to={href} aria-label={label}>
              <SvgIcon Svg={icon} className={iconClassName} />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
