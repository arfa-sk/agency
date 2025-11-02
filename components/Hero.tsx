'use client';

import InfiniteGallery from './InfiniteGallery';

export default function Hero() {
	const sampleImages = [
		{ src: '/images/1.webp', alt: 'Image 1' },
		{ src: '/images/2.webp', alt: 'Image 2' },
		{ src: '/images/4.webp', alt: 'Image 3' },
		{ src: '/images/5.webp', alt: 'Image 4' },
		{ src: '/images/6.webp', alt: 'Image 5' },
		{ src: '/images/7.webp', alt: 'Image 6' },
		{ src: '/images/8.webp', alt: 'Image 7' },
	];

	return (
		<main className="min-h-screen">
			<InfiniteGallery
				images={sampleImages}
				speed={1.2}
				zSpacing={3}
				visibleCount={12}
				falloff={{ near: 0.8, far: 14 }}
				className="h-screen w-full rounded-lg overflow-hidden"
			/>
			<div className="h-screen inset-0 pointer-events-none fixed flex items-center justify-center text-center px-3 mix-blend-exclusion text-white">
				<h1 className="font-serif text-4xl md:text-7xl tracking-tight">
					<span className="italic">I create;</span> therefore I am
				</h1>
			</div>
			
		</main>
	);
}

