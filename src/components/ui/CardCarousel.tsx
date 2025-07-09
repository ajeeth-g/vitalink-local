import React, { useState, useEffect } from 'react';
import Button from '../Button';

export interface CardCarouselProps {
    children: React.ReactNode;
    autoPlay?: boolean;
    autoPlayInterval?: number;
    showDots?: boolean;
    cardClassName?: string;
}

export default function CardCarousel({ 
    children, 
    autoPlay = false, 
    autoPlayInterval = 3000,
    showDots = true,
}: CardCarouselProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const childrenArray = React.Children.toArray(children);

    const nextSlide = () => {
        setCurrentIndex((prevIndex) => 
            prevIndex === childrenArray.length - 1 ? 0 : prevIndex + 1
        );
    };

    const prevSlide = () => {
        setCurrentIndex((prevIndex) => 
            prevIndex === 0 ? childrenArray.length - 1 : prevIndex - 1
        );
    };

    const goToSlide = (index: number) => {
        setCurrentIndex(index);
    };

    // Auto-play functionality
    useEffect(() => {
        if (!autoPlay) return;

        const interval = setInterval(() => {
            nextSlide();
        }, autoPlayInterval);

        return () => clearInterval(interval);
    }, [currentIndex, autoPlay, autoPlayInterval]);

    if (childrenArray.length === 0) {
        return null;
    }

    return (
        <div className="relative w-full">
            {/* Carousel Container */}
            <div className="overflow-hidden rounded-lg">
                <div 
                    className="flex transition-transform duration-300 ease-in-out"
                    style={{
                        transform: `translateX(-${currentIndex * 20}%)`,
                        width: `${childrenArray.length * 100}%`
                    }}
                >
                    {childrenArray.map((child, index) => (
                        <div 
                            key={index}
                            className="w-full flex-shrink-0"
                            style={{ width: `${100 / childrenArray.length}%` }}
                        >
                            {child}
                        </div>
                    ))}
                </div>
                
            </div>
            {/* Dots Indicator */}
            {showDots && childrenArray.length > 1 && (
                <div className="mt-2 items-center justify-center w-full text-center space-x-1">
                    {childrenArray.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => goToSlide(index)}
                            className={`cursor-pointer w-2 h-2 rounded-full transition-all duration-200 ${
                                index === currentIndex 
                                    ? 'bg-[#8baad0] px-3' 
                                    : 'bg-[#94afa8] hover:bg-gray-400'
                            }`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            )}
            <div className='w-full mt-10'>
                <Button className="w-full" onClick={nextSlide}>Next</Button>
            </div>
        </div>
    );
}