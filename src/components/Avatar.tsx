import React from 'react';
import classNames from 'classnames';

type AvatarProps = {
  src?: string;
  alt: string;
  size?: 'small' | 'medium' | 'large';
};

const Avatar: React.FC<AvatarProps> = ({ src, alt, size = 'medium' }) => {
  const sizeClasses = classNames({
    'h-8 w-8': size === 'small',
    'h-12 w-12': size === 'medium',
    'h-16 w-16': size === 'large'
  });

  return (
    <img
      className={classNames('rounded-full object-cover', sizeClasses)}
      src={src || '/default-avatar.png'}
      alt={alt}
    />
  );
};

export default Avatar;