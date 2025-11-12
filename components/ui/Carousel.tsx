import React, { useState, useEffect, Children } from 'react';

interface CarouselProps {
  children: React.ReactNode;
  className?: string;
  autoPlayInterval?: number;
}

export const Carousel: React.FC<CarouselProps> = ({ children, className, autoPlayInterval = 5000 }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  // Use React.Children.map to create slides. This preserves the original keys from the parent component (`App.tsx`),
  // which is crucial for React's reconciliation process. We explicitly use `child.key` for the new wrapper div.
  const slides = React.Children.map(children, (child) => {
    if (React.isValidElement(child)) {
      return (
        <div key={child.key} className="w-full flex-shrink-0">
          {child}
        </div>
      );
    }
    return null;
  })?.filter(Boolean); // Filter out any nulls if non-valid elements were passed as children.

  const itemsCount = slides?.length ?? 0;

  useEffect(() => {
    if (itemsCount <= 1) return;

    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % itemsCount);
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [itemsCount, autoPlayInterval]);

  if (itemsCount === 0) {
    return null;
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {slides}
      </div>
       <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
        {Array.from({ length: itemsCount }).map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`w-2.5 h-2.5 rounded-full transition-colors ${activeIndex === index ? 'bg-[#F7B733]' : 'bg-[#FAF7F0]/50 hover:bg-[#FAF7F0]/75'}`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
