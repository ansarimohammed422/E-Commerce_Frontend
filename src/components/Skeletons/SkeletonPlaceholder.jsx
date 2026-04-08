import React from 'react';

const SkeletonPlaceholder = ({ className = '', width, height, circle = false }) => {
  const style = {};
  if (width) style.width = typeof width === 'number' ? `${width}px` : width;
  if (height) style.height = typeof height === 'number' ? `${height}px` : height;
  if (circle) style.borderRadius = '50%';

  return (
    <div
      className={`bg-surface-container animate-pulse ${className}`}
      style={style}
    >
      {/* Content is primarily for ARIA, visual is via background and dimensions */}
      <span className="sr-only">Loading...</span>
    </div>
  );
};

export default SkeletonPlaceholder;