// src/components/UI/ImageWithPlaceholder.js
'use client';
import { useState } from 'react';
import Image from 'next/image';
import { getPlaceholderImageUrl } from '@/utils/placeholder';

export default function ImageWithPlaceholder({
  src,
  alt,
  width,
  height,
  className = '',
  placeholderText = '',
  ...props
}) {
  const [imageError, setImageError] = useState(!src);
  
  const handleError = () => {
    setImageError(true);
  };

  if (imageError) {
    return (
      <div 
        className={`bg-gray-800 flex items-center justify-center text-gray-500 ${className}`}
        style={{ width, height }}
      >
        {placeholderText || 'No Image'}
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      onError={handleError}
      placeholder="blur"
      blurDataURL={getPlaceholderImageUrl(placeholderText, width, height)}
      {...props}
    />
  );
}