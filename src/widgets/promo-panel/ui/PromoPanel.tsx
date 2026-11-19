import { ImageWithFallback } from '@/shared/ui/image-with-fallback';
import styles from './PromoPanel.module.scss';
import { SvgIcon } from '@/shared/ui/svg-icon';
import type { ComponentType, SVGProps } from 'react';
import avatar from '@/shared/images/foto/foto.jpg';
import telegramIcon from '@/shared/images/icons/tg.svg?react';
import ytIcon from '@/shared/images/icons/yt.svg?react';
import profileIcon from '@/shared/images/icons/profile.svg?react';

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
    href: '#',
    icon: telegramIcon,
    iconClassName: styles.purplePath,
  },
  {
    label: 'YouTube',
    href: '#',
    icon: ytIcon,
    iconClassName: styles.purplePath,
  },
  {
    label: 'Профиль',
    href: '#',
    icon: profileIcon,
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
            <a href={href} aria-label={label}>
              <SvgIcon Svg={icon} className={iconClassName} />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};
