import { IntroBlurb } from '../../../assets/constants';
import { interpolateTextWithLinks } from '../../../util/textInterpolation.tsx';
import { Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import Timeline from './Timeline';

export default function Homepage() {
    const introText = interpolateTextWithLinks(IntroBlurb);
    const heroRef = useRef<HTMLDivElement>(null);
    const [scrolled, setScrolled] = useState(false);

    // the scroll hint is only useful until the visitor starts scrolling
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const scrollPastHero = () => {
        const hero = heroRef.current;
        if (!hero) return;
        window.scrollTo({ top: hero.getBoundingClientRect().bottom + window.scrollY, behavior: 'smooth' });
    };

    return (
        <div className='flex flex-col'>
        <div ref={heroRef} className='relative flex flex-row justify-between items-center gap-4 min-h-screen'>
        <div className="flex flex-col items-left justify-center ml-8 w-[50%] mr-4">
            <h1 className="text-4xl font-bold mb-4">Welcome to Baleinegris's Blog</h1>
            <p className="text-lg mb-8">{introText}</p>
            <div className='flex gap-2'>
                <Link to="/posts/" className="px-6 py-3 w-[30%] min-w-[100px] bg-gray-700 text-gray-100 rounded hover:bg-blue-600 transition">
                    View Posts
                </Link>
                <Link to="/projects/" className="px-6 py-3 w-[30%] min-w-[100px] bg-gray-700 text-gray-100 rounded hover:bg-blue-600 transition">
                    View Projects
                </Link>
            </div>
        </div>
        <img src={`${import.meta.env.BASE_URL}baleinegris-logo.png`} className='hidden md:block rounded-4xl glowing mr-4 ml-4'/>
        <button
            type="button"
            onClick={scrollPastHero}
            aria-label="Scroll down"
            tabIndex={scrolled ? -1 : 0}
            className={`scroll-indicator ${scrolled ? 'scroll-indicator--hidden' : ''}`}
        >
            <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="6 9 12 15 18 9" />
            </svg>
        </button>
        </div>
        <Timeline />
        </div>
    );
}