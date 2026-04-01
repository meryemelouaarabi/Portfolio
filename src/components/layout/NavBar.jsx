import React, { useState, useEffect, useCallback } from 'react'
import { Code, Menu, X } from 'lucide-react'
import { NAV_LINKS, PERSONAL_INFO } from '../../utils/constants'
import { useScrollSpy, scrollToSection } from '../../hooks/useScrollSpy'

const NavBar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    
    // memoize IDs to prevent unnecessary hook re-runs if NAV_LINKS is static
    const sectionIds = React.useMemo(() => NAV_LINKS.map(link => link.id), []);
    const activeSection = useScrollSpy(sectionIds);

    useEffect(() => {
        const handleScroll = () => {
            // Use requestAnimationFrame for a slight performance boost on scroll
            window.requestAnimationFrame(() => {
                setIsScrolled(window.scrollY > 20);
            });
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = useCallback((sectionId) => {
        scrollToSection(sectionId);
        setIsMenuOpen(false);
    }, []);

    // Utility for active classes
    const getLinkClassName = (linkId, isMobile = false) => {
        const isActive = activeSection === linkId;
        const base = isMobile 
            ? "block w-full text-left px-4 py-3 rounded-lg font-medium transition-all duration-300 "
            : "text-sm lg:text-base font-medium transition-all duration-300 ";
        
        if (isMobile) {
            return base + (isActive ? 'text-white bg-white/10' : 'text-white/70 hover:text-white hover:bg-white/5');
        }
        return base + (isActive ? 'text-white' : 'text-white/70 hover:text-white');
    };

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-500 ${
                isScrolled ? 'py-3 bg-black/40 backdrop-blur-xl border-b border-white/5' : 'py-5 bg-transparent'
            }`}
        >
            <div className="max-w-[1320px] mx-auto px-6">
                <div className="flex items-center justify-between">
                    
                    {/* Logo */}
                    <button 
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="flex items-center gap-2 group"
                    >
                        <img src="../images/logo.png" alt="Logo" className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                        <span className="text-xl font-bold bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
                            {PERSONAL_INFO.name.split(' ')[0]}
                        </span>
                    </button>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {NAV_LINKS.map((link) => (
                            <button
                                key={link.id}
                                onClick={() => handleNavClick(link.id)}
                                className={getLinkClassName(link.id)}
                            >
                                {link.label}
                            </button>
                        ))}
                    </div>

                    {/* CTA */}
                    <div className="hidden md:block">
                        <button
                            onClick={() => handleNavClick('contact')}
                            className="px-6 py-2.5 bg-white text-black font-semibold text-sm rounded-full hover:scale-105 active:scale-95 transition-all"
                        >
                            Hire Me
                        </button>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden p-2 text-white"
                        aria-label="Toggle Menu"
                    >
                        {isMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            <div
                className={`md:hidden absolute w-full bg-black/95 backdrop-blur-2xl transition-all duration-300 ease-in-out border-b border-white/10 ${
                    isMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
                }`}
            >
                <div className="px-6 py-8 space-y-4">
                    {NAV_LINKS.map((link) => (
                        <button
                            key={link.id}
                            onClick={() => handleNavClick(link.id)}
                            className={getLinkClassName(link.id, true)}
                        >
                            {link.label}
                        </button>
                    ))}
                    <button
                        onClick={() => handleNavClick('contact')}
                        className="w-full py-4 bg-primary text-white font-bold rounded-xl"
                    >
                        Hire Me
                    </button>
                </div>
            </div>
        </nav>
    )
}

export default NavBar