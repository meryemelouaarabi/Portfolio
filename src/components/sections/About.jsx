import React from 'react';
import { Download, Code2, Sparkles, GraduationCap } from 'lucide-react';
import { PERSONAL_INFO, STATS, EDUCATION } from '../../utils/constants';
import FadeIn from '../animations/Fadein';
import RadialGradientBackground from '../backgrounds/RadialGradientBackground';

const About = () => {
    return (
        <section id="education" className="relative py-20 px-4 md:px-0">
            <RadialGradientBackground variant="education" />

            <div className="max-w-6xl mx-auto">
                {/* Main Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-1 gap-16 items-center">
                    {/* Left Column - Content */}
                    <div className="flex flex-col gap-12">
                        <div className="flex flex-col gap-8">
                            <FadeIn delay={60}>
                                <div className="inline-flex items-center gap-2.5 px-5 py-2.5 border border-primary/20 rounded-full bg-primary/5">
                                    <Code2 className="w-4 h-4 text-primary" />
                                    <span className="text-sm text-primary font-medium">
                                        My academic journal
                                    </span>
                                    <Sparkles className="w-4 h-4 text-primary" />
                                </div>
                            </FadeIn>


                        </div>

                        <FadeIn delay={200}>
                            <div className="grid grid-cols-1 gap-6">

                                {EDUCATION.map((item, index) => (
                                    <div key={index} className="relative group">

                                        <div className="absolute inset-0 bg-linear-to-br from-primary/10 to-primary/5 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>

                                        <div className="relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-primary/20 transition-colors">
                                            <div className="flex items-start gap-4">

                                                <div className="p-3 bg-primary/10 rounded-xl">
                                                    <GraduationCap className="w-6 h-6 text-primary" />
                                                </div>

                                                <div className="flex-1">
                                                    <h3 className="text-lg font-semibold text-white mb-2">
                                                        {item.title}
                                                    </h3>

                                                    <p className="text-sm text-white/70">
                                                        {item.school}
                                                    </p>

                                                    <span className="text-primary text-xs">
                                                        {item.year}
                                                    </span>
                                                </div>

                                            </div>
                                        </div>

                                    </div>
                                ))}

                            </div>
                        </FadeIn>

                        <FadeIn delay={400}>
                            <button
                                onClick={() => window.open(PERSONAL_INFO.resume, '_blank')}
                                className="inline-flex items-center gap-3 bg-white hover:bg-white/90 text-black rounded-full px-8 py-4 text-base font-medium transition-all duration-300 w-fit group"
                            >
                                <Download className="w-5 h-5 group-hover:translate-y-0.5 transition-transform duration-300" />
                                Download Resume
                            </button>
                        </FadeIn>
                    </div>


                </div>
            </div>
        </section>
    )
}

export default About