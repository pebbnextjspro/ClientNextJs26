'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useTheme } from '@/app/context/ThemeContext';
import Image from 'next/image';

const DEFAULT_CATEGORIES = [
  { id: 1, name: 'Electronics', slug: 'electronics', icon: '💻', count: '124 items' },
  { id: 2, name: 'Fashion', slug: 'fashion', icon: '👕', count: '310 items' },
  { id: 3, name: 'Home & Living', slug: 'home-living', icon: '🛋️', count: '98 items' },
  { id: 4, name: 'Groceries', slug: 'groceries', icon: '🛒', count: '450 items' },
  { id: 5, name: 'Beauty & Care', slug: 'beauty-care', icon: '🧴', count: '86 items' },
  { id: 6, name: 'Sports', slug: 'sports', icon: '⚽', count: '64 items' },
  { id: 7, name: 'Books', slug: 'books', icon: '📚', count: '215 items' },
  { id: 8, name: 'Toys & Kids', slug: 'toys-kids', icon: '🧸', count: '73 items' },
];

export default function CategorySliderNew({
  categories = DEFAULT_CATEGORIES,
  minItems = 2, // Shown on small screens (< 640px)
  maxItems = 6, // Shown on large desktop screens (>= 1280px)
}) {
  const sliderRef = useRef(null);
  const [visibleCount, setVisibleCount] = useState(maxItems);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Theme Context

  const {darkmode  ,setcategoryid, categorylist,setproductcolor, setactivecontext,GeCategoryData } = useTheme();

  // Mouse drag state
  const isDragging = useRef(false);
  const hasDragged = useRef(false);
  const startX = useRef(0);
  const scrollStart = useRef(0);

  // Responsive items count clamped between minItems and maxItems
  const updateVisibleCount = useCallback(() => {
    const width = window.innerWidth;
    let count = maxItems;

    if (width < 640) {
      count = minItems; // Exactly 2 items on small screens by default
    } else if (width < 768) {
      count = Math.min(maxItems, Math.max(minItems, 3));
    } else if (width < 1024) {
      count = Math.min(maxItems, Math.max(minItems, 4));
    } else if (width < 1280) {
      count = Math.min(maxItems, Math.max(minItems, 5));
    } else {
      count = maxItems;
    }

    setVisibleCount(Math.max(minItems, Math.min(maxItems, count)));
  }, [minItems, maxItems]);

  const checkScrollButtons = useCallback(() => {
    const el = sliderRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 2);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
  }, []);

  useEffect(() => {
    GeCategoryData();
    updateVisibleCount();
    checkScrollButtons();

    window.addEventListener('resize', updateVisibleCount);
    window.addEventListener('resize', checkScrollButtons);
    return () => {
      window.removeEventListener('resize', updateVisibleCount);
      window.removeEventListener('resize', checkScrollButtons);
    };
  }, [updateVisibleCount, checkScrollButtons, categories]);

  // Slide by one visible viewport width (or one item step)
  const slide = (direction) => {
    const el = sliderRef.current;
    if (!el) return;
    const step = el.clientWidth * 0.8;
    el.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  // Mouse Drag Handlers
  const handleMouseDown = (e) => {
    const el = sliderRef.current;
    if (!el) return;
    isDragging.current = true;
    hasDragged.current = false;
    startX.current = e.pageX - el.offsetLeft;
    scrollStart.current = el.scrollLeft;
    el.style.cursor = 'grabbing';
    el.style.scrollBehavior = 'auto';
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    e.preventDefault();
    const el = sliderRef.current;
    if (!el) return;
    const x = e.pageX - el.offsetLeft;
    const walk = (x - startX.current) * 1.4;
    if (Math.abs(walk) > 5) {
      hasDragged.current = true;
    }
    el.scrollLeft = scrollStart.current - walk;
  };

  const stopDragging = () => {
    const el = sliderRef.current;
    if (!el) return;
    isDragging.current = false;
    el.style.cursor = 'grab';
    el.style.scrollBehavior = 'smooth';
  };

  // Prevent accidental navigation when releasing a drag
  const handleLinkClick = (e) => {
    if (hasDragged.current) {
      e.preventDefault();
      hasDragged.current = false;
    }
  };

  const gapPx = 12; // 0.75rem gap between cards

  return (
    <section className="w-full max-w-7xl mx-auto px-4 py-6 select-none">
      {/* Header & Controls */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800">Shop by Category</h2>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => slide('left')}
            disabled={!canScrollLeft}
            aria-label="Scroll categories left"
            className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-300 bg-white text-gray-700 shadow-sm transition hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            &#8592;
          </button>
          <button
            type="button"
            onClick={() => slide('right')}
            disabled={!canScrollRight}
            aria-label="Scroll categories right"
            className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-300 bg-white text-gray-700 shadow-sm transition hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            &#8594;
          </button>
        </div>
      </div>

      {/* Slider Track */}
      <div
        ref={sliderRef}
        onScroll={checkScrollButtons}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        style={{ gap: `${gapPx}px` }}
        className="flex overflow-x-auto scroll-smooth cursor-grab [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
       
       {categories.map((cat) => (
        <div>
             <Image
                  src={`${process.env.NEXT_PUBLIC_IMAGE_LINK}${cat.CategoryImgUrl}`}
                  alt='headphone'
                  width={100}
                  height={100}
                />     
        </div>
        //   <Link
        //     key={cat.id}
        //     href={`${process.env.NEXT_PUBLIC_IMAGE_LINK}${cat.CategoryImgUrl}`}
        //     onClick={handleLinkClick}
        //     draggable={false}
        //     style={{
        //       flex: `0 0 calc((100% - ${(visibleCount - 1) * gapPx}px) / ${visibleCount})`,
        //     }}
        //     className="group flex flex-col items-center justify-center p-4 rounded-xl border border-gray-200 bg-white shadow-sm hover:border-orange-500 hover:shadow-md transition"
        //   >
        //   </Link>
        ))}
      </div>
    </section>
  );
}