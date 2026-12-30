
import React from 'react';

const svgIcons = import.meta.glob('@/assets/icons/*.svg', {
  eager: true,
  import: 'default',
  query: '?react',
});

const pngIcons = import.meta.glob('@/assets/icons/*.png', {
  eager: true,
  import: 'default',
});

const getIconMap = (icons) =>
  Object.fromEntries(
    Object.entries(icons).map(([path, component]) => [
      path.split('/').pop().replace(/\.(svg|png)$/, ''),
      component,
    ])
  );

const svgMap = getIconMap(svgIcons);
const pngMap = getIconMap(pngIcons);

function Icon({ name, size = 24, className = '', ...rest }) {
  const SvgIcon = svgMap[name];

  if (SvgIcon) {
    return (
      <SvgIcon
        width={size}
        height={size}
        className={`icon ${className}`.trim()}
        aria-hidden={rest.alt ? undefined : true}
        {...rest}
      />
    );
  }

  const pngSrc = pngMap[name];

  if (pngSrc) {
    return (
      <img
        src={pngSrc}
        alt={rest.alt ?? name}
        width={size}
        height={size}
        className={`icon-png ${className}`.trim()}
        {...rest}
      />
    );
  }

  return null;
}

export default Icon;

