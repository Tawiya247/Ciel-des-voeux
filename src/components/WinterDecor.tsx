import { motion } from 'motion/react';
import { useRef } from 'react';

type WinterDecorProps = {
	soundEnabled?: boolean;
	onSleighPass?: () => void;
};

export default function WinterDecor({ soundEnabled = false, onSleighPass }: WinterDecorProps) {
	const playedThisPass = useRef(false);

	function detectPass(latest: { x?: string | number }) {
		if (!soundEnabled || !onSleighPass || typeof window === 'undefined') return;

		const x = typeof latest.x === 'number' ? latest.x : Number.parseFloat(latest.x ?? '');
		if (!Number.isFinite(x)) return;

		if (x < -window.innerWidth * 0.9) playedThisPass.current = false;
		if (x > window.innerWidth * 0.35 && !playedThisPass.current) {
			playedThisPass.current = true;
			onSleighPass();
		}
	}

	return (
		<div className="winter-decor">
			<motion.div
				className="santa-flight"
				role="img"
				aria-label="Le Père Noël traverse le ciel dans son traîneau"
				initial={{ x: '-100vw' }}
				animate={{ x: '120vw', y: [0, -9, 0, 5, 0] }}
				transition={{
					x: { duration: 27, ease: 'linear', repeat: Infinity, repeatDelay: 5 },
					y: { duration: 5, ease: 'easeInOut', repeat: Infinity },
				}}
				onUpdate={detectPass}
			>
				<svg viewBox="0 0 340 108" fill="none" aria-hidden="true">
					<path className="sleigh-trace" d="M46 46h130" />
					<g className="reindeer reindeer--back">
						<path d="M38 43c10-9 27-9 36-1l9 1 7 7-8 5-13-3-12 5-12-2-9-6 2-6Z" />
						<path d="m48 54-4 18m16-15 1 18m13-20 8 17m-4-29 4-7 7 1m-9 0-2-7 3-2m0 8 5-5" />
						<path d="m34 41-5-6 1-7m0 7-5-3m5 3 2-6" />
						<circle cx="79" cy="43" r="1.8" className="santa-eye" />
					</g>
					<g className="reindeer reindeer--front">
						<path d="M115 39c12-10 29-8 37 0l10 2 5 7-8 5-12-4-12 7-12-1-10-7 2-6Z" />
						<path d="m124 53-3 18m16-16 2 19m12-21 9 17m-5-29 5-6 7 2m-8 0-1-7 4-2m-1 8 6-4" />
						<path d="m111 38-5-6 2-7m-1 7-5-3m5 3 2-6" />
						<circle cx="157" cy="40" r="1.8" className="santa-eye" />
					</g>
					<path className="harness" d="M85 48h29m55 0 24 2" />
					<path className="sleigh-runner" d="M185 79c21 10 59 11 79 0m-70-6c21 8 46 7 62-1" />
					<path className="sleigh-body" d="m190 49 72 1-9 21h-53l-10-22Z" />
					<path className="sleigh-scroll" d="M194 48c1-17 27-18 29-1m-19 0c1-10 14-10 15 0" />
					<path className="santa-coat" d="M224 31c4-9 15-13 23-8l8 13-3 13h-23l-6-9 1-9Z" />
					<path className="santa-trim" d="m221 43 32 1m-25-19 13 21m-18-18 5-4" />
					<circle cx="238" cy="19" r="8" className="santa-face" />
					<path className="santa-hat" d="m230 15 3-11 8 8 11 2-5 6-17-5Z" />
					<path className="santa-beard" d="m231 23 15 1-2 8-9 2-5-5 1-6Z" />
					<path className="sack" d="m258 29 15-8 11 10-3 17-18-2-5-17Z" />
					<path className="sack-tie" d="m258 28 13 3 3-7" />
					<rect className="sleigh-present sleigh-present--one" x="199" y="37" width="15" height="13" rx="1" />
					<path className="sleigh-present-ribbon" d="M206.5 37v13m-7-9h14m-7-4c-6-6-8 2 0 3 8-1 6-9 0-3Z" />
					<path className="sleigh-present sleigh-present--two" d="M210 32h12v17h-12z" />
					<path className="sleigh-present-ribbon" d="M216 32v17m-6-12h12m-6-5c-5-5-6 2 0 3 6-1 5-8 0-3Z" />
				</svg>
				<span className="santa-flight__spark" aria-hidden="true">✦</span>
			</motion.div>

		</div>
	);
}
