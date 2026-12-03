import React from 'react';

interface ObecLogoProps {
  className?: string;
  size?: number;
  src?: string;
}

export const ObecLogo: React.FC<ObecLogoProps> = ({
  className = 'w-10 h-10',
  size,
  src = '/obec-logo.png',
}) => {
  return (
    <img
      src={src || '/obec-logo.png'}
      alt="ตราสัญลักษณ์สำนักงานคณะกรรมการการศึกษาขั้นพื้นฐาน (สพฐ.)"
      className={`object-contain inline-block shrink-0 bg-transparent ${className}`}
      style={size ? { width: size, height: size } : undefined}
      loading="eager"
      onError={(e) => {
        const target = e.currentTarget;
        target.onerror = null;
        target.src = '/obec-logo.png';
      }}
    />
  );
};
