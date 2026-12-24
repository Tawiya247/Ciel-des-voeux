import { useEffect, useRef } from 'react';

type Flake = {
	x: number;
	y: number;
	radius: number;
	speed: number;
	drift: number;
	phase: number;
	opacity: number;
};

export default function Snowfall() {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		const context = canvas?.getContext('2d');
		if (!canvas || !context) return;

		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
		if (reducedMotion.matches) return;

		let width = window.innerWidth;
		let height = window.innerHeight;
		let frame = 0;
		let animationId = 0;
		const flakes: Flake[] = [];

		const resize = () => {
			width = window.innerWidth;
			height = window.innerHeight;
			const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
			canvas.width = width * ratio;
			canvas.height = height * ratio;
			canvas.style.width = `${width}px`;
			canvas.style.height = `${height}px`;
			context.setTransform(ratio, 0, 0, ratio, 0, 0);
			const count = Math.min(72, Math.max(30, Math.round((width * height) / 19000)));
			flakes.length = 0;
			for (let index = 0; index < count; index += 1) {
				flakes.push({
					x: Math.random() * width,
					y: Math.random() * height,
					radius: 0.7 + Math.random() * 1.7,
					speed: 0.25 + Math.random() * 0.55,
					drift: 0.14 + Math.random() * 0.34,
					phase: Math.random() * Math.PI * 2,
					opacity: 0.18 + Math.random() * 0.43,
				});
			}
		};

		const draw = () => {
			context.clearRect(0, 0, width, height);
			frame += 0.008;
			for (const flake of flakes) {
				flake.y += flake.speed;
				flake.x += Math.sin(frame + flake.phase) * flake.drift;
				if (flake.y > height + 5) {
					flake.y = -5;
					flake.x = Math.random() * width;
				}
				context.beginPath();
				context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
				context.fillStyle = `rgba(245, 239, 218, ${flake.opacity})`;
				context.fill();
			}
			animationId = window.requestAnimationFrame(draw);
		};

		resize();
		animationId = window.requestAnimationFrame(draw);
		window.addEventListener('resize', resize);
		return () => {
			window.cancelAnimationFrame(animationId);
			window.removeEventListener('resize', resize);
		};
	}, []);

	return <canvas className="snowfall" ref={canvasRef} aria-hidden="true" />;
}
