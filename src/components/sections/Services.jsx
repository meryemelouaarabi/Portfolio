import React, { useState, useRef } from "react";
import { reports } from "../../data/services";
import { Wrench, ChevronLeft, ChevronRight } from "lucide-react";
import FadeIn from "../animations/Fadein";

const Services = () => {
  const sortedReports = [...reports].sort((a, b) => Number(b.year) - Number(a.year));

  return (
    <section id="reports" className="relative py-20 bg-black overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 opacity-20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/20 opacity-20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      </div>

      {/* Grid Pattern Background */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(to right, white 1px, transparent 1px),
            linear-gradient(to bottom, white 1px, transparent 1px)
          `,
          backgroundSize: '30px 30px'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn delay={0}>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full mb-6">
              <Wrench className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium tracking-wider uppercase">
                Reports
              </span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-normal text-white mb-4 max-w-2xl mx-auto">
              Report Covers and Project Documentation
            </h2>
            <p className="text-lg text-white/60 max-w-xl mx-auto">
              Browse covers of completed reports and project documentation.
            </p>
          </div>
        </FadeIn>
        {/* Rapports Carousel (pagination similaire à Projects) */}
        <FadeIn delay={120}>
          <div className="relative">
            <CarouselWrapper reports={sortedReports} />
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
 
// Carousel wrapper component implemented below to keep Services component tidy
const CarouselWrapper = ({ reports }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollContainerRef = useRef(null);

  const scrollToIndex = (index) => {
    setCurrentIndex(index);
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const cardWidth = container.offsetWidth / 3;
      container.scrollTo({ left: cardWidth * index, behavior: 'smooth' });
    }
  };

  const nextSlide = () => {
    const maxIndex = Math.max(0, reports.length - 3);
    const newIndex = Math.min(currentIndex + 1, maxIndex);
    scrollToIndex(newIndex);
  };

  const prevSlide = () => {
    const newIndex = Math.max(currentIndex - 1, 0);
    scrollToIndex(newIndex);
  };

  return (
    <div>
      <div ref={scrollContainerRef} className="overflow-x-auto scroll-smooth snap-x snap-mandatory hide-scrollbar">
        <div className="flex gap-7 pb-4">
          {reports.map((r) => (
            <div key={r.id} className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] shrink-0 snap-start">
              <FadeIn delay={80}>
                <div className="group relative rounded-3xl overflow-hidden shadow-xl bg-gradient-to-br from-white/3 to-white/2 hover:shadow-2xl hover:scale-[1.02] transition-transform border border-white/10">
                  <div className="relative">
                    <div style={{ aspectRatio: '3/4' }} className="w-full overflow-hidden bg-gray-800">
                      <img src={r.cover} alt={r.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>

                    <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1 text-sm text-white font-medium">
                      {r.year}
                    </div>
                  </div>

                  <div className="p-5 bg-gradient-to-t from-black/60 to-transparent">
                    <h3 className="text-xl font-semibold text-white mb-2">{r.title}</h3>
                    <p className="text-sm text-white/60 mb-4">{r.description}</p>


                  </div>
                </div>
              </FadeIn>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      {reports.length > 3 && (
        <>
          <button
            onClick={prevSlide}
            disabled={currentIndex === 0}
            className="flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 lg:-translate-x-4 items-center justify-center w-10 h-10 lg:w-12 lg:h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/20"
            aria-label="Previous reports"
          >
            <ChevronLeft className="w-6 h-6 text-orange-400" />
          </button>
          <button
            onClick={nextSlide}
            disabled={currentIndex >= reports.length - 3}
            className="flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 lg:translate-x-4 items-center justify-center w-10 h-10 lg:w-12 lg:h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/20"
            aria-label="Next reports"
          >
            <ChevronRight className="w-6 h-6 text-orange-400" />
          </button>
        </>
      )}

      {/* Navigation Dots */}
      {reports.length > 3 && (
        <div className="flex items-center justify-center gap-2 mt-8">
          {Array.from({ length: Math.max(0, reports.length - 2) }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => scrollToIndex(idx)}
              className={`transition-all duration-300 rounded-full ${currentIndex === idx ? 'bg-primary w-6 h-2' : 'bg-white/30 w-2 h-2 hover:bg-white/50'}`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Services;