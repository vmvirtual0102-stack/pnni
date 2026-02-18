import React from 'react';

const Logo = ({ className = "h-10 md:h-12 w-auto" }) => {
  const [src, setSrc] = React.useState('/images/panini-logo.png');
  return (
    <img
      src={src}
      alt="Panini"
      className={`block ${className}`}
      onError={() => setSrc('/images/panini-logo.svg')}
    />
  );
};

export default Logo;
