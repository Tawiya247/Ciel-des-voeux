import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import WinterDecor from './WinterDecor';

const wishes = [
	{
		id: 'famille',
		title: 'Famille',
		message: 'Que votre maison soit remplie de rires, de douceur et de moments qu’on garde longtemps.',
		x: 29,
		y: 58,
	},
	{
		id: 'amis',
		title: 'Amitié',
		message: 'À celles et ceux qui rendent les jours ordinaires un peu plus lumineux : merci d’être là.',
		x: 83,
		y: 26,
	},
	{
		id: 'paix',
		title: 'Paix',
		message: 'Un peu de calme, une grande respiration, et la chaleur de savoir que nous sommes ensemble.',
		x: 14,
		y: 70,
	},
	{
		id: 'joie',
		title: 'Petites joies',
		message: 'Que les bonheurs simples — une table partagée, un message inattendu — illuminent votre hiver.',
		x: 87,
		y: 65,
	},
	{
		id: 'avenir',
		title: 'L’avenir',
		message: 'Pour la suite, je vous souhaite des portes ouvertes, des élans nouveaux et de belles surprises.',
		x: 50,
		y: 13,
	},
] as const;

type Wish = (typeof wishes)[number];

export default function MessageSky() {
	const [selectedWish, setSelectedWish] = useState<Wish | null>(null);
	const [copied, setCopied] = useState(false);
	const cardJingle = useRef<HTMLAudioElement>(null);
	const sleighPass = useRef<HTMLAudioElement>(null);
	const santaLaugh = useRef<HTMLAudioElement>(null);
	const bellsLoop = useRef<HTMLAudioElement>(null);
	const audioStarted = useRef(false);

	function playSound(audioRef: React.RefObject<HTMLAudioElement | null>, volume: number) {
		if (!audioStarted.current || !audioRef.current) return;

		audioRef.current.currentTime = 0;
		audioRef.current.volume = volume;
		void audioRef.current.play().catch(() => {
			// Browsers may block playback until the visitor has interacted with the page.
		});
	}

	useEffect(() => {
		let laughTimer: number | undefined;
		let laughStarted = false;
		let bellsStarted = false;

		const playLaugh = () => {
			const audio = santaLaugh.current;
			if (!audio) return;
			audio.currentTime = 0;
			audio.volume = 0.22;
			void audio.play().catch(() => {});
		};

		const startAudio = () => {
			const laugh = santaLaugh.current;
			const bells = bellsLoop.current;
			if (!laugh || !bells) return;

			if (!laughStarted) {
				laugh.currentTime = 0;
				laugh.volume = 0.22;
				void laugh.play().then(() => {
					laughStarted = true;
					audioStarted.current = true;
					laughTimer = window.setTimeout(function repeatLaugh() {
						playLaugh();
						laughTimer = window.setTimeout(repeatLaugh, 90_000 + Math.random() * 30_000);
					}, 90_000 + Math.random() * 30_000);
					removeStartListenersIfReady();
				}).catch(() => {});
			}
			if (!bellsStarted) {
				bells.loop = true;
				bells.volume = 0.08;
				void bells.play().then(() => {
					bellsStarted = true;
					audioStarted.current = true;
					removeStartListenersIfReady();
				}).catch(() => {});
			}

			function removeStartListenersIfReady() {
				if (!laughStarted || !bellsStarted) return;
				window.removeEventListener('pointerdown', startAudio);
				window.removeEventListener('keydown', startAudio);
			}
		};

		window.addEventListener('pointerdown', startAudio);
		window.addEventListener('keydown', startAudio);
		return () => {
			window.removeEventListener('pointerdown', startAudio);
			window.removeEventListener('keydown', startAudio);
			if (laughTimer !== undefined) window.clearTimeout(laughTimer);
		};
	}, []);

	function openWish(wish: Wish) {
		playSound(cardJingle, 0.2);
		setSelectedWish(wish);
	}

	function closeWish() {
		playSound(santaLaugh, 0.22);
		setSelectedWish(null);
	}

	useEffect(() => {
		if (!selectedWish) return;

		const closeOnEscape = (event: KeyboardEvent) => {
			if (event.key === 'Escape') closeWish();
		};

		window.addEventListener('keydown', closeOnEscape);
		return () => window.removeEventListener('keydown', closeOnEscape);
	}, [selectedWish]);

	async function shareSky() {
		const shareData = {
			title: 'Un ciel de vœux',
			text: 'Je t’envoie un peu de lumière pour les fêtes ✨',
			url: window.location.href,
		};

		try {
			if (navigator.share) {
				await navigator.share(shareData);
			} else {
				await navigator.clipboard.writeText(shareData.url);
				setCopied(true);
				window.setTimeout(() => setCopied(false), 2200);
			}
		} catch {
			// A dismissed native share sheet is an intentional, quiet exit.
		}
	}

	return (
		<main className="page-shell">
			<header className="topbar">
				<a className="wordmark" href="#accueil" aria-label="Un ciel de vœux, accueil">
					<span className="wordmark__star" aria-hidden="true">✳</span>
					<span>un ciel <i>de vœux</i></span>
				</a>
				<div className="topbar__edition"><span className="live-dot" /> ÉDITION D’HIVER <span>·</span> 2026</div>
			</header>

			<section className="sky" id="accueil" aria-labelledby="hero-title">
				<div className="sky__grain" aria-hidden="true" />
				<div className="sky__halo sky__halo--one" aria-hidden="true" />
				<div className="sky__halo sky__halo--two" aria-hidden="true" />
				<div className="horizon" aria-hidden="true">
					<div className="horizon__ridge horizon__ridge--back" />
					<div className="horizon__ridge horizon__ridge--front" />
					<div className="horizon__village">
						<span className="house house--one" /><span className="house house--two" />
						<span className="house house--three" /><span className="house house--four" />
					</div>
				</div>

				<div className="hero-copy">
					<p className="eyebrow"><span className="eyebrow__line" /> UN MOT POUR TOI, POUR NOUS, POUR TOUS</p>
					<h1 id="hero-title">La nuit est<br />plus belle<br /><em>ensemble.</em></h1>
					<p className="hero-copy__intro">J’ai accroché quelques vœux dans le ciel.<br className="desktop-break" /> Choisis une lumière, où que ton regard se pose.</p>
					<div className="hero-copy__signoff"><span className="signoff-line" /> AVEC TOUTE MA TENDRESSE</div>
				</div>

				<div className="tree-scene">
					<div className="tree-scene__aura" />
					<div className="tree-scene__ground" />
					<img
						className="christmas-tree"
						src="/images/green%20christmas%20tree.png"
						alt="Sapin de Noël décoré avec ses cadeaux"
					/>
				</div>

				<div className="orbit-lines" aria-hidden="true">
					<svg viewBox="0 0 1000 600" preserveAspectRatio="none">
						<path d="M85 250C250 80 360 430 510 250S760 110 920 240" />
						<path d="M110 445C260 340 360 510 505 350S770 425 900 310" />
					</svg>
				</div>
				<WinterDecor soundEnabled onSleighPass={() => playSound(sleighPass, 0.14)} />

				<div className="wishes-map" aria-label="Carte des vœux">
					{wishes.map((wish, index) => (
						<motion.button
							key={wish.id}
							className={`wish-star wish-star--${index + 1}`}
							style={{ left: `${wish.x}%`, top: `${wish.y}%` }}
							type="button"
							aria-label={`Découvrir le vœu : ${wish.title}`}
							onClick={() => openWish(wish)}
							initial={{ opacity: 0, scale: 0.5 }}
							animate={{ opacity: 1, scale: 1 }}
							transition={{ delay: 0.45 + index * 0.12, duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
							whileHover={{ scale: 1.22, rotate: 12, boxShadow: '0 0 30px rgba(228, 205, 144, .28)' }}
							whileTap={{ scale: 0.84, rotate: -8 }}
						>
							<span className="wish-star__glyph" aria-hidden="true">✦</span>
							<span className="wish-star__label">{wish.title}</span>
						</motion.button>
					))}
				</div>

				<div className="sky-caption">
					<span className="sky-caption__ornament" aria-hidden="true">✳</span>
					<span>LES FÊTES SONT PLUS DOUCES<br />QUAND ON LES PARTAGE</span>
				</div>
				<div className="explore-hint"><span className="explore-hint__mouse"><span /></span> TOUCHE UNE ÉTOILE POUR DÉCOUVRIR</div>
				<div className="page-index" aria-hidden="true">01 <span /> 25</div>
				<div className="side-note" aria-hidden="true">UN PETIT MORCEAU DE CIEL À GARDER</div>
			</section>

			<footer className="footer">
				<p>Que la lumière trouve toujours son chemin jusqu’à vous.</p>
				<button className="share-button" onClick={shareSky} type="button">
					<span aria-hidden="true">↗</span> {copied ? 'LIEN COPIÉ' : 'PARTAGER CE CIEL'}
				</button>
			</footer>
			<audio ref={cardJingle} className="sound-audio" src="/sounds/card-jingle.mp3" preload="none" aria-hidden="true" />
			<audio ref={sleighPass} className="sound-audio" src="/sounds/sleigh-pass.mp3" preload="none" aria-hidden="true" />
			<audio ref={santaLaugh} className="sound-audio" src="/sounds/santa-laugh.mp3" preload="auto" aria-hidden="true" />
			<audio ref={bellsLoop} className="sound-audio" src="/sounds/sleigh-loop.mp3" preload="auto" aria-hidden="true" />

			<AnimatePresence>
				{selectedWish && (
					<motion.div
						className="wish-modal-backdrop"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						onClick={closeWish}
					>
						<motion.section
							className="wish-card"
							role="dialog"
							aria-modal="true"
							aria-labelledby="wish-title"
							aria-describedby="wish-message"
							onClick={(event) => event.stopPropagation()}
							initial={{ opacity: 0, y: 35, rotateY: -18, rotateX: 7, scale: 0.82 }}
							animate={{ opacity: 1, y: 0, rotateY: 0, rotateX: 0, scale: 1 }}
							exit={{ opacity: 0, y: 16, rotateY: 10, rotateX: -4, scale: 0.9 }}
							transition={{ type: 'spring', stiffness: 190, damping: 17, mass: 0.8 }}
							style={{ transformPerspective: 900 }}
						>
							<motion.div
								className="wish-card__sparkle"
								aria-hidden="true"
								initial={{ rotate: -70, scale: 0 }}
								animate={{ rotate: [0, 18, 0], scale: [1.3, 1, 1] }}
								transition={{ delay: 0.16, duration: 0.72, ease: 'backOut' }}
							>✳</motion.div>
							<p className="wish-card__eyebrow">UN VŒU DANS LE CIEL</p>
							<h2 id="wish-title">{selectedWish.title}</h2>
							<motion.p
								className="wish-card__message"
								id="wish-message"
								initial={{ opacity: 0, y: 12 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: 0.2, duration: 0.45 }}
							>{selectedWish.message}</motion.p>
							<div className="wish-card__rule"><span>✦</span></div>
							<button className="wish-card__close" type="button" aria-label="Fermer le vœu" onClick={closeWish}>RETOURNER AUX ÉTOILES <span aria-hidden="true">↗</span></button>
						</motion.section>
					</motion.div>
				)}
			</AnimatePresence>
		</main>
	);
}
