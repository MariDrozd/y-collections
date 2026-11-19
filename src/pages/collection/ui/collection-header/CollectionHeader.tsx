import { SvgIcon } from '@/shared/ui/svg-icon';
import filterIcon from '@/shared/images/icons/filter.svg?react';
import { IntroWrapper } from '@/shared/ui/intro-wrapper';

type CollectionHeaderProps = {
  title: string;
  description: string;
  imageSrc?: string | null;
  onOpenInfo: () => void;
};

export const CollectionHeader = ({
  title,
  description,
  imageSrc,
  onOpenInfo,
}: CollectionHeaderProps) => {
  return (
    <IntroWrapper
      title={title}
      description={description}
      imageSrc={imageSrc}
      onActionClick={onOpenInfo}
      icon={<SvgIcon Svg={filterIcon} size={36} />}
      btnLabel="Открыть сведения о коллекции"
    />
  );
};
