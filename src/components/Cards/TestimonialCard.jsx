import React from "react";
import { Link } from "react-router-dom";
import { HiStar } from "react-icons/hi2";

const TestimonialCard = ({ review, productName, productId }) => {
  if (!review) return null;

  return (
    <div className="bg-surface-variant p-6 rounded-2xl shadow-lg border border-outline/20 flex flex-col h-full">
      <div className="flex items-center mb-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <HiStar
            key={i}
            className={`w-5 h-5 ${i < review.rating ? "text-yellow-400" : "text-outline/50"}`}
          />
        ))}
      </div>

      <p className="text-on-surface-variant/90 leading-relaxed mb-4 italic text-sm">
        "{review.comment}"
      </p>

      <div className="mt-auto pt-3 border-t border-outline/30">
        <p className="text-sm font-semibold text-on-surface-variant">
          {review.user}
        </p>
        {productName && productId && (
          <p className="text-xs text-primary hover:text-primary-dark mt-0.5">
            Reviewed{" "}
            <Link
              to={`/products/${productId}`}
              className="font-medium underline"
            >
              {productName}
            </Link>
          </p>
        )}
      </div>
    </div>
  );
};

export default TestimonialCard;
