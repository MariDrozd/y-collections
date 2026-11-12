import { ImageWithFallback } from '@/shared/ui/image-with-fallback';
import styles from './PromoPanel.module.scss';
import { SvgIcon } from '@/shared/ui/svg-icon';
import type { ComponentType, SVGProps } from 'react';

type ProfileLink = {
  label: string;
  href: string;
	icon: ComponentType<SVGProps<SVGSVGElement>>;
	iconClassName?: string;
};

type PromoPanelProps = {
  name: string;
  role: string;
  avatarSrc?: string;
  links?: ProfileLink[];
};

export const PromoPanel = ({
  name,
  role,
  avatarSrc,
	links = [],
}: PromoPanelProps) => {
	return (
		 <div className={styles.promo}>
    <div className={styles.profile}>
      <ImageWithFallback
        src={avatarSrc}
        alt=""
        title={name}
        className={styles.avatar}
        fallback={<span className={styles.avatar} aria-hidden="true" />}
      />

      <div className={styles.profileInfo}>
        <p className={styles.name}>{name}</p>
        <p className={styles.role}>{role}</p>
      </div>
    </div>

    <p className={styles.description}>
      Guru — это эксперты YeaHub, которые помогают развивать комьюнити.
    </p>

    {links.length > 0 && (
      <ul className={styles.socialLinks}>
        {links.map(({ label, href, icon, iconClassName }) => (
          <li key={label}>
            <a href={href} aria-label={label}>
							<SvgIcon
								Svg={icon} className={iconClassName}/>
            </a>
          </li>
        ))}
      </ul>
    )}
  </div>
	)
}
 
