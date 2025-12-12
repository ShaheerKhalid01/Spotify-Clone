// src/utils/placeholder.js
export const getPlaceholderImage = (text = 'No Image', width = 200, height = 200) => {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = width;
  canvas.height = height;
  
  // Background color
  ctx.fillStyle = '#1a1a1a';
  ctx.fillRect(0, 0, width, height);
  
  // Text
  ctx.font = '16px Arial';
  ctx.fillStyle = '#4a4a4a';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, width / 2, height / 2);
  
  return canvas.toDataURL();
};

// For server-side rendering
export const getPlaceholderImageUrl = (text = 'No Image', width = 200, height = 200) => {
  return `data:image/svg+xml;base64,${btoa(`
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#1a1a1a"/>
      <text x="50%" y="50%" fill="#4a4a4a" font-family="Arial" font-size="16" text-anchor="middle" dy=".3em">${text}</text>
    </svg>
  `)}`;
};