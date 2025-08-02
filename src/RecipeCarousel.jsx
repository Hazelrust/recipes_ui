import React, { useState, useRef, useEffect } from 'react';

const RecipeCarousel = ({ 
  cardWidth = 220,
  cardHeight = 220,
  showControls = true 
}) => {
  const defaultProducts = [
    {
      id: 1,
      name: "Fried Chicken",
      details: "20 mins | 4 serving",
      image: "https://images.unsplash.com/photo-1426869981800-95ebf51ce900?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
      id: 2,
      name: "Pasta Carbonara",
      details: "15 mins | 2 serving",
      image: "https://images.unsplash.com/photo-1608756687911-aa1599ab3bd9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGFzdGElMjBjYXJib25hcmF8ZW58MHx8MHx8fDI%3D"
    },
    {
      id: 3,
      name: "Caesar Salad",
      details: "10 mins | 3 serving",
      image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
      id: 4,
      name: "Beef Tacos",
      details: "25 mins | 4 serving",
      image: "https://images.unsplash.com/photo-1640983743761-4f0e0204bc58?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmVlZiUyMHRhY29zfGVufDB8fDB8fHwy"
    },
    {
      id: 5,
      name: "Chocolate Cake",
      details: "45 mins | 8 serving",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
      id: 6,
      name: "Chocolate Ice Cream",
      details: "10 mins | 1 serving",
      image: "https://images.unsplash.com/photo-1562790879-dfde82829db0?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
      id: 7,
      name: "Pad Thai",
      details: "10 mins | 1 serving",
      image: "https://images.unsplash.com/photo-1637806930600-37fa8892069d?q=80&w=685&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
      id: 8,
      name: "Curry Chicken Katsu",
      details: "30 mins | 2 serving",
      image: "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
      id: 9,
      name: "Seared Tuna",
      details: "10 mins | 1 serving",
      image: "https://images.unsplash.com/photo-1501595091296-3aa970afb3ff?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
      id: 10,
      name: "Juicy Steak",
      details: "20 mins | 4 serving",
      image: "https://images.unsplash.com/photo-1662499754738-e0d6ac84f308?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    }
  ];

  const [index, setIndex] = useState(0);
  const [containerWidth, setContainerWidth] = useState(1200);
  const [favorites, setFavorites] = useState(new Set());
  const carouselRef = useRef(null);

  const getVisibleWidth = () => {
    if (carouselRef.current) {
      return carouselRef.current.clientWidth;
    }
    return containerWidth;
  };
  
  const itemsPerView = Math.floor(getVisibleWidth() / (cardWidth + 12));
  const maxDots = Math.max(1, defaultProducts.length - itemsPerView + 1);

  useEffect(() => {
    const handleResize = () => {
      if (carouselRef.current) {
        const newWidth = carouselRef.current.clientWidth;
        setContainerWidth(newWidth);
        
        const newItemsPerView = Math.floor(newWidth / (cardWidth + 12));
        const newMaxDots = Math.max(1, defaultProducts.length - newItemsPerView + 1);
        if (index >= newMaxDots) {
          setIndex(0);
        }
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, [index, defaultProducts.length, cardWidth]);

  const slide = (direction) => {
    setIndex(prevIndex => {
      let newIndex = prevIndex + direction;
      const maxIndex = Math.max(0, defaultProducts.length - Math.floor(getVisibleWidth() / (cardWidth + 12)));
      
      if (newIndex >= maxIndex) {
        newIndex = 0;
      } else if (newIndex < 0) {
        newIndex = maxIndex - 1;
      }
      
      return newIndex;
    });
  };

  useEffect(() => {
    if (carouselRef.current) {
      carouselRef.current.scrollTo({
        left: index * cardWidth,
        behavior: 'smooth'
      });
    }
  }, [index, cardWidth]);

  const handlePrevClick = () => slide(-1);
  const handleNextClick = () => slide(1);

  const toggleFavorite = (index) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(index)) {
      newFavorites.delete(index);
    } else {
      newFavorites.add(index);
    }
    setFavorites(newFavorites);
  };

  const handleCardClick = (product) => {
    console.log('Recipe clicked:', product.name);
    alert(`Selected: ${product.name}`);
  };

  return (
    <div className="relative w-full max-w-6xl mx-auto">
      <div 
        ref={carouselRef}
        className="flex overflow-x-auto gap-3 p-4 scrollbar-hide"
        style={{ 
          scrollbarWidth: 'none', 
          msOverflowStyle: 'none',
          scrollSnapType: 'x mandatory'
        }}
      >
        {defaultProducts.map((product, idx) => (
          <div 
            key={product.id}
            className="flex-none bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 cursor-pointer"
            style={{ 
              width: `${cardWidth}px`,
              scrollSnapAlign: 'start'
            }}
            onClick={() => handleCardClick(product)}
          >
            <div className="relative">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full object-cover" 
                style={{ height: `${cardHeight}px` }}
              />
              <div className="absolute top-2 right-2">
                <button 
                  className={`rounded-full p-2 transition-colors duration-200 ${
                    favorites.has(idx) 
                      ? 'bg-red-500 text-white' 
                      : 'bg-white text-gray-900 hover:bg-red-50'
                  }`}
                  onClick={(e) => {
                    e.stopPropagation(); //
                    toggleFavorite(idx);
                  }}
                >
                  <svg 
                    className="w-5 h-5" 
                    fill={favorites.has(idx) ? "currentColor" : "none"} 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" 
                    />
                  </svg>
                </button>
              </div>
            </div>
            <div className="p-3">
              <h3 className="text-base text-white font-semibold mb-1 hover:text-blue-300 transition-colors"> {/* ลดขนาดตัวอักษรจาก text-lg เป็น text-base */}
                {product.name}
              </h3>
              <p className="text-sm text-gray-300">
                {product.details}
              </p>
            </div>
          </div>
        ))}
      </div>

      {showControls && (
        <>
          <button 
            onClick={handlePrevClick}
            className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full p-3 shadow-lg transition-all duration-200 z-10"
          >
            <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button 
            onClick={handleNextClick}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full p-3 shadow-lg transition-all duration-200 z-10"
          >
            <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}

      <div className="flex justify-center mt-6 gap-2">
        {Array.from({ length: maxDots }, (_, idx) => (
          <button
            key={idx}
            onClick={() => setIndex(idx)}
            className={`w-3 h-3 rounded-full transition-colors duration-200 hover:scale-110 ${
              idx === index ? 'bg-blue-500' : 'bg-gray-400 hover:bg-gray-300'
            }`}
          />
        ))}
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default RecipeCarousel