import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

const defaultSlides = [
  {
    id: 1,
    badge: "WHO-GMP & ISO 9001:2015 Aligned",
    title: "Precision Medicines for Everyday Clinical Trust",
    subtitle:
      "Dependable prescription formulations across Women's Health, Fertility, Gastroenterology, and Prenatal Nutrition.",
    buttonText: "Explore Rx Products",
    buttonLink: "/products",
    secondaryButtonText: "PCD Franchise",
    secondaryButtonLink: "/pcd-distribution",
    image:
      "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=1920&q=80",
  },
  {
    id: 2,
    badge: "Pan-India Distribution Network",
    title: "Partner With a Growing Pharmaceutical Brand",
    subtitle:
      "Monopoly rights, promotional support, and timely dispatch for PCD franchise partners across India.",
    buttonText: "Partner With Us",
    buttonLink: "/contact",
    secondaryButtonText: "Learn More",
    secondaryButtonLink: "/about",
    image:
      "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1920&q=80",
  },
  {
    id: 3,
    badge: "Quality-First Formulations",
    title: "Science-Backed Care You Can Rely On",
    subtitle:
      "Every batch undergoes strict quality assurance to ensure safety, efficacy, and consistent patient outcomes.",
    buttonText: "Our Quality Standards",
    buttonLink: "/quality",
    secondaryButtonText: "Health Insights",
    secondaryButtonLink: "/health-insights",
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1920&q=80",
  },
];

export default function HeroSlider({ slides = defaultSlides, autoSlideInterval = 5000 }) {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const total = slides.length;

  const nextSlide = () => {
    setCurrent((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  useEffect(() => {
    if (isPaused || total <= 1) return;
    const timer = setInterval(nextSlide, autoSlideInterval);
    return () => clearInterval(timer);
  }, [current, isPaused, autoSlideInterval, total]);

  if (!slides || total === 0) return null;

  return (
    <section
      className="relative w-full h-[500px] sm:h-[540px] lg:h-[600px] overflow-hidden bg-[#0A2540]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Keyframe Animation Styles */}
      <style>{`
        @keyframes heroFadeUp {
          0% {
            opacity: 0;
            transform: translateY(24px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes biociusTextShimmer {
          0% {
            background-position: 200% center;
          }
          100% {
            background-position: -200% center;
          }
        }
        .animate-hero-fade-up {
          opacity: 0;
          animation: heroFadeUp 0.75s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .hero-teal-shimmer {
          background-image: linear-gradient(
            110deg,
            #ffffff 0%,
            #ffffff 36%,
            #5eead4 46%,
            #2dd4bf 50%,
            #38bdf8 54%,
            #ffffff 64%,
            #ffffff 100%
          );
          background-size: 250% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation:
            heroFadeUp 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.15s forwards,
            biociusTextShimmer 4.5s linear infinite;
          opacity: 0;
        }
      `}</style>

      {/* Slides */}
      {slides.map((slide, index) => {
        const isActive = index === current;

        return (
          <div
            key={slide.id || index}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            {/* Background Image */}
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover object-center transition-transform duration-[6000ms] ease-out"
              style={{ transform: isActive ? "scale(1.0)" : "scale(1.08)" }}
            />

            {/* Gradient Overlay (matches Biocius Navy & Teal theme) */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#061A2E]/90 via-[#0A2540]/70 to-[#0B6E6E]/35" />

            {/* Text Content */}
            <div className="absolute inset-0 flex items-center">
              <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12 w-full">
                {isActive && (
                  <div key={current} className="max-w-2xl text-white">
                    {slide.badge && (
                      <span
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 text-xs sm:text-sm font-medium tracking-wide mb-5 animate-hero-fade-up"
                        style={{ animationDelay: "0.08s" }}
                      >
                        <span className="w-2 h-2 rounded-full bg-[#2DD4BF]" />
                        {slide.badge}
                      </span>
                    )}

                    {/* Teal Shimmer Animated Title */}
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight mb-4 hero-teal-shimmer">
                      {slide.title}
                    </h1>

                    {slide.subtitle && (
                      <p
                        className="text-base sm:text-lg text-slate-200 leading-relaxed mb-8 max-w-xl animate-hero-fade-up"
                        style={{ animationDelay: "0.3s" }}
                      >
                        {slide.subtitle}
                      </p>
                    )}

                    <div
                      className="flex flex-wrap items-center gap-4 animate-hero-fade-up"
                      style={{ animationDelay: "0.45s" }}
                    >
                      {slide.buttonText && (
                        <Link
                          to={slide.buttonLink || "/products"}
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B6E6E] hover:bg-[#095959] text-white font-semibold text-sm sm:text-base transition-all shadow-lg shadow-[#0B6E6E]/30"
                        >
                          {slide.buttonText}
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      )}

                      {slide.secondaryButtonText && (
                        <Link
                          to={slide.secondaryButtonLink || "/contact"}
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white font-semibold text-sm sm:text-base transition-all"
                        >
                          {slide.secondaryButtonText}
                        </Link>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}

      {/* Previous / Next Arrows */}
      {total > 1 && (
        <>
          <button
            onClick={prevSlide}
            aria-label="Previous slide"
            className="hidden sm:flex absolute left-4 md:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 items-center justify-center rounded-full bg-white/15 hover:bg-white/30 backdrop-blur-sm text-white border border-white/20 transition"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={nextSlide}
            aria-label="Next slide"
            className="hidden sm:flex absolute right-4 md:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 items-center justify-center rounded-full bg-white/15 hover:bg-white/30 backdrop-blur-sm text-white border border-white/20 transition"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      {/* Pagination Dots */}
      {total > 1 && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                index === current
                  ? "w-8 bg-[#2DD4BF]"
                  : "w-2.5 bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}