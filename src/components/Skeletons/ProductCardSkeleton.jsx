import React from 'react';
import SkeletonPlaceholder from './SkeletonPlaceholder';

const ProductCardSkeleton = () => {
  return (
    <div 
      className="bg-surface rounded-3xl shadow-sm border border-outline/20 overflow-hidden flex flex-col"
    >
      {/* Image Skeleton */}
      <SkeletonPlaceholder className="aspect-[1/1] w-full" /> 
      
      <div className="p-5 flex flex-col flex-grow">
        {/* Title Skeleton */}
        <SkeletonPlaceholder height={20} width="80%" className="mb-2 rounded" />
        {/* Description Skeleton (2 lines) */}
        <SkeletonPlaceholder height={14} width="95%" className="mb-1 rounded" />
        <SkeletonPlaceholder height={14} width="70%" className="mb-4 rounded" /> {/* Increased bottom margin */}
        {/* Price Skeleton */}
        <SkeletonPlaceholder height={24} width="40%" className="mt-auto rounded" /> {/* Removed pt-2 as it's visual only */}
      </div>
      <div className="p-4 pt-2"> {/* Adjusted padding for button container */}
        {/* Button Skeleton */}
        <SkeletonPlaceholder height={42} width="100%" className="rounded-full" /> {/* Match button height */}
      </div>
    </div>
  );
};

export default ProductCardSkeleton;