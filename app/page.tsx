'use client';

import { useEffect, useState, useRef } from 'react';
import InfiniteGallery from '@/components/InfiniteGallery';

export default function Home() {
	const [scrollProgress, setScrollProgress] = useState(0);
	const heroRef = useRef<HTMLElement>(null);
	const progressRef = useRef(0);
	const sampleImages = [
		{ src: 'https://picsum.photos/1920/1080?random=1', alt: 'Image 1' },
		{ src: 'https://picsum.photos/1920/1080?random=2', alt: 'Image 2' },
		{ src: 'https://picsum.photos/1920/1080?random=3', alt: 'Image 3' },
		{ src: 'https://picsum.photos/1920/1080?random=4', alt: 'Image 4' },
		{ src: 'https://picsum.photos/1920/1080?random=5', alt: 'Image 5' },
		{ src: 'https://picsum.photos/1920/1080?random=6', alt: 'Image 6' },
		{ src: 'https://picsum.photos/1920/1080?random=7', alt: 'Image 7' },
		{ src: 'https://picsum.photos/1920/1080?random=8', alt: 'Image 8' },
	];

	useEffect(() => {
		let rafId: number | null = null;
		let ticking = false;

		const updateScrollProgress = () => {
			if (!heroRef.current) return;
			
			const viewportHeight = window.innerHeight;
			const heroHeight = viewportHeight * 6; // 600vh - longer parallax effect
			
			// More robust calculation that works at all scroll positions including top
			// Calculate progress ensuring it works when scrolling up at max scroll (top of page)
			const scrollOffset = window.scrollY;
			const heroTop = heroRef.current.offsetTop;
			
			// Progress from 0 to 1 as we scroll through hero section
			let progress = 0;
			if (scrollOffset <= heroTop) {
				// At top of page or before hero starts - progress = 0
				// This ensures parallax works even when scrolling up at max scroll position
				progress = 0;
			} else if (scrollOffset >= heroTop + heroHeight) {
				// Past hero section - progress = 1
				progress = 1;
			} else {
				// Within hero section - smooth progress from 0 to 1
				progress = (scrollOffset - heroTop) / heroHeight;
			}
			
			progress = Math.max(0, Math.min(1, progress));
			
			// Only update if changed significantly for performance
			if (Math.abs(progress - progressRef.current) > 0.0001) {
				progressRef.current = progress;
				setScrollProgress(progress);
			}
			ticking = false;
		};

		const onScroll = () => {
			if (!ticking) {
				rafId = requestAnimationFrame(() => {
					updateScrollProgress();
				});
				ticking = true;
			}
		};

		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', updateScrollProgress, { passive: true });
		updateScrollProgress(); // Initial calculation
		
		return () => {
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', updateScrollProgress);
			if (rafId !== null) {
				cancelAnimationFrame(rafId);
			}
		};
	}, []);

  return (
		<>
			{/* Hero Section - 2 screens for parallax */}
		<section ref={heroRef} className="relative h-[600vh] w-full">
			{/* Sticky gallery - stays visible during scroll */}
			<div className="sticky top-0 h-screen w-full overflow-hidden">
					<InfiniteGallery
						images={sampleImages}
						speed={1.2}
						zSpacing={3}
						visibleCount={12}
						falloff={{ near: 0.8, far: 14 }}
						scrollProgress={scrollProgress}
						className="h-full w-full"
					/>
					{/* Hero Text Overlay - fades as scroll progresses */}
					<div className="absolute inset-0 pointer-events-none flex items-center justify-center text-center px-3 mix-blend-exclusion text-white z-10">
						<h1 
							className="font-serif text-4xl md:text-7xl tracking-tight transition-opacity duration-300"
							style={{ opacity: Math.max(0, 1 - scrollProgress * 1.2) }}
						>
							<span className="italic">I create;</span> therefore I am
						</h1>
					</div>
				</div>
			</section>

			{/* About Section */}
			<section className="min-h-screen flex items-center justify-center px-6 py-20 bg-background text-foreground">
				<div className="max-w-5xl w-full space-y-12">
					<h2 className="font-serif text-5xl md:text-6xl font-bold text-center">
						About Me
					</h2>
					<div className="space-y-6 text-lg md:text-xl leading-relaxed">
						<p className="text-center max-w-3xl mx-auto">
							With years of experience in digital design and development, I specialize in creating compelling visual narratives and seamless user experiences. My work combines aesthetics with functionality, always keeping the end user at the center of every decision.
						</p>
						<p className="text-center max-w-3xl mx-auto opacity-80">
							I believe in the power of thoughtful design to solve complex problems and create meaningful connections. Every project is an opportunity to learn, grow, and push creative boundaries.
						</p>
					</div>
				</div>
			</section>

			{/* Skills/Expertise Section */}
			<section className="min-h-screen flex items-center justify-center px-6 py-20 bg-background text-foreground">
				<div className="max-w-6xl w-full space-y-12">
					<h2 className="font-serif text-5xl md:text-6xl font-bold text-center">
						Expertise
					</h2>
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
						<div className="space-y-4 p-6 rounded-lg border border-foreground/10 hover:border-foreground/30 transition-colors">
							<h3 className="text-2xl font-semibold">Design</h3>
							<p className="opacity-70 leading-relaxed">
								UI/UX Design, Brand Identity, Visual Design, Prototyping
							</p>
						</div>
						<div className="space-y-4 p-6 rounded-lg border border-foreground/10 hover:border-foreground/30 transition-colors">
							<h3 className="text-2xl font-semibold">Development</h3>
							<p className="opacity-70 leading-relaxed">
								Frontend Development, React, Next.js, TypeScript
							</p>
						</div>
						<div className="space-y-4 p-6 rounded-lg border border-foreground/10 hover:border-foreground/30 transition-colors">
							<h3 className="text-2xl font-semibold">Tools</h3>
							<p className="opacity-70 leading-relaxed">
								Figma, Adobe Creative Suite, Git, VS Code
							</p>
						</div>
						<div className="space-y-4 p-6 rounded-lg border border-foreground/10 hover:border-foreground/30 transition-colors">
							<h3 className="text-2xl font-semibold">Process</h3>
							<p className="opacity-70 leading-relaxed">
								User Research, Wireframing, Testing, Iteration
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* Philosophy Section */}
			<section className="min-h-screen flex items-center justify-center px-6 py-20 bg-background text-foreground">
				<div className="max-w-4xl w-full space-y-12 text-center">
					<h2 className="font-serif text-5xl md:text-6xl font-bold">
						Philosophy
					</h2>
					<div className="space-y-8">
						<blockquote className="text-2xl md:text-3xl font-serif italic opacity-90">
							"Design is not just what it looks like and feels like. Design is how it works."
						</blockquote>
						<p className="text-lg md:text-xl opacity-80 leading-relaxed max-w-2xl mx-auto">
							This philosophy guides everything I create. I believe that exceptional design seamlessly blends form and function, creating experiences that are both beautiful and intuitive. Every pixel, every interaction, every decision serves a purpose.
          </p>
        </div>
				</div>
			</section>

			{/* Contact Section */}
			<section className="min-h-screen flex items-center justify-center px-6 py-20 bg-background text-foreground">
				<div className="max-w-4xl w-full space-y-12 text-center">
					<h2 className="font-serif text-5xl md:text-6xl font-bold">
						Get In Touch
					</h2>
					<p className="text-lg md:text-xl opacity-80 max-w-2xl mx-auto leading-relaxed">
						Ready to bring your vision to life? Let's collaborate and create something extraordinary together.
					</p>
					<div className="flex flex-wrap justify-center gap-4">
						<a
							href="#"
							className="px-8 py-4 bg-foreground text-background rounded-full font-medium hover:opacity-90 transition-opacity"
						>
							Contact Me
          </a>
          <a
							href="#"
							className="px-8 py-4 border border-foreground/20 rounded-full font-medium hover:bg-foreground/5 transition-colors"
						>
							View Portfolio
          </a>
        </div>
    </div>
			</section>
		</>
  );
}
