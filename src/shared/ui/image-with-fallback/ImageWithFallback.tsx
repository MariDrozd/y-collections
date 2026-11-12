import { useState, type ReactNode } from 'react';
import styles from './ImageWithFallback.module.scss';

type ImageWithFallbackProps = {
  src?: string | null;
  alt?: string;
  className?: string;
	fallback?: ReactNode;
	title: string;
};

export const ImageWithFallback = ({
  src,
  alt='',
  className,
	fallback,
	title
}: ImageWithFallbackProps) => {
	const [failedImageSrc, setFailedImageSrc] = useState<string | null>(null);
	
	const commonFallback = fallback ? fallback : <div className={styles.fallback}>{title}</div>

  if (!src || src === failedImageSrc) {
    return commonFallback;
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailedImageSrc(src)}
      className={className}
    />
  );
};
