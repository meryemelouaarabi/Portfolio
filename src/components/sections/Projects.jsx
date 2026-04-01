import React, { useState, useRef, useMemo } from 'react';
import { projects, categories } from '../../data/projects';
import { Briefcase, Sparkles, Target, Globe, ChevronLeft, ChevronRight } from 'lucide-react';
import ProjectCard from '../ui/ProjectCard';
import FadeIn from '../animations/Fadein';

const Projects = () => {
    const [activeCategory, setActiveCategory] = useState('All');
    const [currentIndex, setCurrentIndex] = useState(0);
    const scrollContainerRef = useRef(null);

    // Fonction pour convertir la chaîne "duree" en objet Date pour le tri
    const parseDate = (dureeStr) => {
        // On extrait la dernière partie de la chaîne (la date de fin ou la date unique)
        // Exemple: "June 26 - July 26, 2023" -> prend "July 26, 2023"
        const parts = dureeStr.split('-');
        const dateToParse = parts[parts.length - 1].trim();
        return new Date(dateToParse);
    };

    // Tri et filtrage des projets
    const filteredProjects = useMemo(() => {
        // 1. Filtrer par catégorie
        const filtered = activeCategory === 'All'
            ? [...projects]
            : projects.filter(project => project.category === activeCategory);

        // 2. Trier par date décroissante (plus récent en premier)
        return filtered.sort((a, b) => parseDate(b.duree) - parseDate(a.duree));
    }, [activeCategory]);

    const handleCategoryChange = (category) => {
        setActiveCategory(category);
        setCurrentIndex(0);
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        }
    };

    const scrollToIndex = (index) => {
        setCurrentIndex(index);
        if (scrollContainerRef.current) {
            const container = scrollContainerRef.current;
            const inner = container.firstElementChild;
            if (inner && inner.children[index]) {
                const target = inner.children[index];
                container.scrollTo({ left: target.offsetLeft, behavior: 'smooth' });
            }
        }
    };

    const nextSlide = () => {
        const maxIndex = Math.max(0, filteredProjects.length - 1);
        if (currentIndex < maxIndex) scrollToIndex(currentIndex + 1);
    };

    const prevSlide = () => {
        if (currentIndex > 0) scrollToIndex(currentIndex - 1);
    };

    const categoryIcons = {
        'All': Target,
        'Academic Project': Sparkles,
        'Internship': Briefcase,
        'Personal Project': Globe
    };

    return (
        <section id="projects" className="relative py-20 bg-black overflow-hidden">
            {/* Background elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-1/3 right-0 w-96 h-96 bg-primary/20 opacity-20 rounded-full blur-3xl" />
                <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-primary/20 opacity-20 rounded-full blur-3xl" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <FadeIn delay={0}>
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full mb-6">
                            <Briefcase className="w-4 h-4 text-primary" />
                            <span className="text-sm text-primary font-medium">My Work</span>
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-normal text-white mb-4">Featured Projects and Professional Internships</h2>
                        <p className="text-lg text-white/60 max-w-2xl mx-auto">Showcasing my best work sorted by recency</p>
                    </div>
                </FadeIn>

                {/* Category Filter */}
                <FadeIn delay={100}>
                    <div className="flex flex-wrap justify-center gap-3 mb-16">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => handleCategoryChange(category)}
                                className={`group relative px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                                    activeCategory === category ? 'text-white' : 'text-white/60 hover:text-white'
                                }`}
                            >
                                <div className={`absolute inset-0 rounded-full transition-all duration-300 ${
                                    activeCategory === category ? 'bg-primary/10 opacity-100' : 'bg-white/5 border border-white/10 group-hover:bg-white/10'
                                }`} />
                                <div className="relative flex items-center gap-2">
                                    {React.createElement(categoryIcons[category], { className: "w-4 h-4" })}
                                    <span className="text-sm">{category}</span>
                                </div>
                                {activeCategory === category && (
                                    <div className="absolute inset-0 rounded-full bg-primary blur-xl opacity-50 -z-10" />
                                )}
                            </button>
                        ))}
                    </div>
                </FadeIn>

                {/* Projects Carousel */}
                <FadeIn delay={200}>
                    <div className="relative">
                        <div ref={scrollContainerRef} className="overflow-x-auto scroll-smooth snap-x snap-mandatory hide-scrollbar">
                            <div className="flex gap-7 pb-4">
                                {filteredProjects.map((project) => (
                                    <div key={project.id} className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] shrink-0 snap-start">
                                        <ProjectCard project={project} />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Navigation Arrows */}
                        {filteredProjects.length > 3 && (
                            <>
                                <button
                                    onClick={prevSlide}
                                    disabled={currentIndex === 0}
                                    className="flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 lg:-translate-x-4 items-center justify-center w-10 h-10 lg:w-12 lg:h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/20"
                                >
                                    <ChevronLeft className="w-6 h-6" />
                                </button>
                                <button
                                    onClick={nextSlide}
                                    disabled={currentIndex >= filteredProjects.length - 3}
                                    className="flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 lg:translate-x-4 items-center justify-center w-10 h-10 lg:w-12 lg:h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/20"
                                >
                                    <ChevronRight className="w-6 h-6" />
                                </button>
                            </>
                        )}
                    </div>
                </FadeIn>
            </div>
        </section>
    );
};

export default Projects;