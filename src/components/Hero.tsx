import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Slide {
  id: number;
  title: string;
  subtitle: string;
  tagline: string;
  image: string;
  category: string;
  model: string;
}

const slides: Slide[] = [
  {
    id: 1,
    title: "ENGINEERED FOR MOTION / NEXT-GEN SNEAKERS",
    subtitle: "Experience maximum muscle support, adaptive ventilation, and explosive carbon-fiber spring returns.",
    tagline: "ELITE PERFORMANCE",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=1920",
    category: "Shoes",
    model: "Model: Isabella R. / Gear: WINNERS Fly V2"
  },
  {
    id: 2,
    title: "ZERO CHAFE VAPORKNIT APPAREL",
    subtitle: "Engineered with laser-cut ventilation zones and dynamic thermoregulating fabrics that cool on contact.",
    tagline: "NEXT-GEN DRY-FIT",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1920",
    category: "Dry-Fit Apparel",
    model: "Model: Marcus V. / Gear: Stealth Compression Vest"
  },
  {
    id: 3,
    title: "QUANTUM MARATHON NEW DROPS",
    subtitle: "Crafted for elite long-distance runners to break speed records and shatter personal limits.",
    tagline: "EXPLOSIVE NEW RELEASES",
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=1920",
    category: "New Drops",
    model: "Model: Sarah J. / Gear: Carbon Sprint-6"
  }
];

// Sliding variants for fluid horizontal transitions
const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0
  }),
  center: {
    x: 0,
    opacity: 1
  },
  exit: (direction: number) => ({
    x: direction < 0 ? '100%' : '-100%',
    opacity: 0
  })
};

interface HeroProps {
  onExploreClick: (category?: string) => void;
}

export default function Hero({ onExploreClick }: HeroProps) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 8500);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative min-h-[600px] md:h-[550px] w-full overflow-hidden bg-neutral-950 border-b border-neutral-900" id="hero-slider">
      <div className="relative w-full h-full min-h-[600px] md:h-[550px]">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={current}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 220, damping: 28 },
              opacity: { duration: 0.4 }
            }}
            className="absolute inset-0 flex flex-col md:flex-row h-full w-full min-h-[600px] md:h-[550px]"
          >
            {/* Left: Text Content on Dark Premium Slate */}
            <div className="w-full md:w-1/2 flex flex-col justify-center px-8 sm:px-12 md:px-16 lg:px-24 py-16 md:py-0 bg-neutral-950 text-left">
              <div className="max-w-md">
                <motion.span
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.4 }}
                  className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-[#ccff00] mb-4 block font-bold"
                >
                  {slides[current].tagline}
                </motion.span>

                <motion.h1
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight text-white tracking-tighter mb-6 uppercase"
                >
                  {(() => {
                    const words = slides[current].title.split(" ");
                    if (words.length > 2) {
                      const lastWords = [words.pop(), words.pop()].reverse().join(" ");
                      return (
                        <>
                          {words.join(" ")} <br className="hidden lg:inline" />
                          <span className="text-[#ccff00]">{lastWords}</span>
                        </>
                      );
                    }
                    return slides[current].title;
                  })()}
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.4 }}
                  className="text-xs sm:text-sm text-neutral-400 tracking-wide max-w-sm mb-8 leading-relaxed font-normal"
                >
                  {slides[current].subtitle}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.4 }}
                >
                  <button
                    onClick={() => onExploreClick(slides[current].category)}
                    className="group relative px-10 py-4 bg-[#ccff00] text-black font-black text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 rounded-none shadow-[0_0_20px_rgba(204,255,0,0.15)] hover:shadow-white/10"
                  >
                    Discover Now
                  </button>
                </motion.div>
              </div>
            </div>

            {/* Right: Premium Athletic Image */}
            <div className="w-full md:w-1/2 bg-neutral-900 relative overflow-hidden h-[300px] md:h-auto border-t md:border-t-0 md:border-l border-neutral-900">
              <img
                src={slides[current].image}
                alt={slides[current].title}
                className="absolute inset-0 h-full w-full object-cover object-center scale-100 hover:scale-102 transition-transform duration-1000 ease-out"
                referrerPolicy="no-referrer"
              />
              {/* Slate Overlay */}
              <div className="absolute inset-0 bg-neutral-950/15 pointer-events-none" />

              <div className="absolute bottom-6 right-6 bg-neutral-950/90 backdrop-blur-md p-3 text-[9px] uppercase tracking-wider text-neutral-400 border border-neutral-800">
                <span className="font-bold text-[#ccff00]">{slides[current].model}</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide Navigation Buttons (Electric Accent Elements) */}
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 z-30 -translate-y-1/2 rounded-none border border-neutral-800 bg-neutral-950/80 p-3 text-white backdrop-blur-xs transition-all hover:bg-[#ccff00] hover:text-black hover:border-[#ccff00]"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 z-30 -translate-y-1/2 rounded-none border border-neutral-800 bg-neutral-950/80 p-3 text-white backdrop-blur-xs transition-all hover:bg-[#ccff00] hover:text-black hover:border-[#ccff00]"
        aria-label="Next Slide"
      >
        <ChevronRight className="h-4 w-4" />
      </button>

      {/* Progress Indicators */}
      <div className="absolute bottom-8 left-8 z-30 flex space-x-2.5">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setDirection(index > current ? 1 : -1);
              setCurrent(index);
            }}
            className={`h-0.5 transition-all duration-300 ${
              current === index ? 'w-10 bg-[#ccff00]' : 'w-4 bg-neutral-700'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
