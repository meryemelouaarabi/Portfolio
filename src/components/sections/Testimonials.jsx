import React, { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star, MapPin } from 'lucide-react';
import { testimonials } from '../../data/testimonials';
import FadeIn from '../animations/Fadein';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollContainerRef = useRef(null);

  const scrollToIdx = (index) => {
    setCurrentIndex(index);
    if (scrollContainerRef.current) {
      // compute the actual slide width (first child of the flex row)
      const slide = scrollContainerRef.current.querySelector('.flex > div');
      const cardWidth = slide ? slide.offsetWidth : scrollContainerRef.current.offsetWidth;
      scrollContainerRef.current.scrollTo({ left: cardWidth * index, behavior: 'smooth' });
    }
  };

  const nextTestimonial = () => {
    const newIndex = (currentIndex + 1) % testimonials.length;
    scrollToIdx(newIndex);
  };

  const prevTestimonial = () => {
    const newIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
    scrollToIdx(newIndex);
  };

  // stats were previously generic; we now show per-testimonial rating badge

return (
    <section id="testimonials" className="relative py-20 bg-black overflow-hidden">
      {/* Background Effect */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/10 opacity-90 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full">
            <Quote className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary font-medium tracking-wider uppercase">Internships</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-normal text-white mb-4 max-w-xl mx-auto mt-6">
            Companies Where I Completed Internships
          </h2>
          <p className="text-lg text-white/60 max-w-xl mx-auto">
            Overview of the companies, their locations, and my role during each internship.
          </p>
        </div>

        <div className="relative">
          {/* Scroll Container */}
          <div 
            ref={scrollContainerRef}
            className="overflow-x-hidden scroll-smooth"
            style={{ scrollSnapType: 'x mandatory' }}
          >
            <div className="flex">
              {testimonials.map((testimonial, index) => (
                <div 
                  key={testimonial.id}
                  className="w-full shrink-0 px-4"
                  style={{ scrollSnapAlign: 'start' }}
                >
                  <div className="max-w-4xl mx-auto">
                    <div className="flex flex-col md:flex-row gap-6 items-stretch">
                      
                      {/* Image Section */}
                      <div className="relative w-full md:w-1/3">
                        <div className="relative h-72 rounded-2xl overflow-hidden">
                          <img 
                            src={testimonial.image}
                        
                            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                          />
                          
                          {/* Logo Overlay */}
                          <div className="absolute bottom-4 left-4">
                            {testimonial.logo && (
                              <div className="bg-black/40 rounded-xl p-2 inline-flex items-center shadow-lg backdrop-blur-sm">
                                <img
                                  src={testimonial.logo}
                                  alt={`${testimonial.company} logo`}
                                  className="h-12 object-contain"
                                />
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Content Section */}
                      <div className="flex-1 flex flex-col justify-between py-4">
                        <div className="mb-6">
                          {testimonial.logo ? (
                            <img
                              src={testimonial.logo}
                              alt={`${testimonial.company} logo`}
                              className="w-16 h-16 object-contain mb-4"
                            />
                          ) : (
                            <Quote className="w-7 h-7 text-primary mb-4 opacity-50" />
                          )}
                          <p className="text-lg md:text-xl text-white leading-relaxed">
                            {testimonial.company}
                          </p>
                          {testimonial.location && (
                            <a
                              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                                testimonial.location
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-4 inline-flex items-center gap-2 px-3 py-1 bg-white/5 text-white/90 rounded-md border border-white/10 hover:bg-white/10 transition-all"
                              aria-label={`View ${testimonial.company} on Google Maps`}
                            >
                              <MapPin className="w-4 h-4 text-primary" />
                              <span className="text-sm">View on Google Maps</span>
                            </a>
                          )}
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-white font-medium mb-1">
                              
                            </div>
                            <div className="text-white/60 text-sm">
                              {testimonial.position}
                            </div>
                          </div>

                          <div className="flex gap-1">
                            {[...Array(testimonial.rating || 0)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                            ))}
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevTestimonial}
            className="flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 lg:-translate-x-4 items-center justify-center w-10 h-10 lg:w-12 lg:h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full hover:bg-white/20 transition-all"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>

          <button
            onClick={nextTestimonial}
            className="flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 lg:translate-x-4 items-center justify-center w-10 h-10 lg:w-12 lg:h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full hover:bg-white/20 transition-all"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="flex items-center justify-center gap-2 mt-10">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollToIdx(index)}
              className={`transition-all duration-300 rounded-full ${
                index === currentIndex
                  ? 'bg-white w-6 h-2'
                  : 'bg-white/30 w-2 h-2 hover:bg-white/50'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;