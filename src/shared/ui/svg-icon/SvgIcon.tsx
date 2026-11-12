import type { ComponentType, SVGProps } from 'react';

type SvgIconProps = SVGProps<SVGSVGElement> & {
  Svg: ComponentType<SVGProps<SVGSVGElement>>;
  size?: number | string;
};

export const SvgIcon = ({
  Svg,
  size = 24,
  width,
  height,
  ...svgProps
}: SvgIconProps) => (
  <Svg
    width={width ?? size}
    height={height ?? size}
    {...svgProps}
  />
);