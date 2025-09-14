import { useState, useEffect } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";

interface Photo {
  src: string;
  alt: string;
  caption: string;
}

export function PhotoCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set());

  // Preload next image
  useEffect(() => {
    const nextIndex = (currentIndex + 1) % photos.length;
    if (!loadedImages.has(nextIndex)) {
      const img = new Image();
      img.src = photos[nextIndex].src;
      img.onload = () => {
        setLoadedImages(prev => new Set([...prev, nextIndex]));
      };
    }
  }, [currentIndex, loadedImages]);

  const photos: Photo[] = [
    {
      src: "/A11-min.jpg",
      alt: "Professional Makeup Artist",
      caption: "Traditional look"
    },
    {
      src: "/A2-min.jpg",
      alt: "Bridal Makeup",
      caption: "Bridal Elegance"
    },
    {
      src: "/A3-min.jpg",
      alt: "Party Makeup",
      caption: "Pre wedding look"
    },
    {
      src: "/A4-min.jpg",
      alt: "Traditional Wedding Makeup",
      caption: "Saree look"
    },
    {
      src: "/A5-min.jpg",
      alt: "Eye Makeup",
      caption: "Hair style"
    }
  ];

  const nextPhoto = () => {
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  };

  const prevPhoto = () => {
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const goToPhoto = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <div className="relative">
      {/* Main Image Container */}
      <div className="aspect-[21/9] bg-gradient-to-br from-pink-100 to-purple-100 relative overflow-hidden">
        <ImageWithFallback
          src={photos[currentIndex].src}
          alt={photos[currentIndex].alt}
          className="w-full h-full object-cover transition-opacity duration-300"
          loading="lazy"
        />
        
        {/* Navigation Arrows */}
        <div className="absolute inset-0 flex items-center justify-between p-4">
          <Button
            variant="secondary"
            size="icon"
            className="bg-white/80 hover:bg-white/90 backdrop-blur-sm h-8 w-8"
            onClick={prevPhoto}
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            className="bg-white/80 hover:bg-white/90 backdrop-blur-sm h-8 w-8"
            onClick={nextPhoto}
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>

        {/* Caption */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className="bg-black/50 backdrop-blur-sm rounded-lg px-3 py-2">
            <p className="text-white text-sm text-center">
              {photos[currentIndex].caption}
            </p>
          </div>
        </div>
      </div>

      {/* Dots Indicator */}
      <div className="flex justify-center gap-2 mt-3">
        {photos.map((_, index) => (
          <button
            key={index}
            onClick={() => goToPhoto(index)}
            className={`w-2 h-2 rounded-full transition-colors ${
              index === currentIndex 
                ? "bg-primary" 
                : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}