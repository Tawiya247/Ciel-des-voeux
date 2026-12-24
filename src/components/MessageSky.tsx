import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';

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

	useEffect(() => {
		if (!selectedWish) return;

		const closeOnEscape = (event: KeyboardEvent) => {
			if (event.key === 'Escape') setSelectedWish(null);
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

				<div className="tree-scene" aria-hidden="true">
					<div className="tree-scene__aura" />
					<div className="tree-scene__ground" />
					<svg className="christmas-tree" viewBox="0 0 360 490" fill="none" role="presentation">
						<path d="M180 5 189 25 211 21 201 41 218 55 196 57 191 79 176 62 156 73 162 51 143 39 165 34 166 12 180 5Z" fill="#F4D68B" />
						<path d="M180 68 116 173 144 169 91 252 127 245 64 340 148 323 140 404 220 404 212 323 296 340 233 245 269 252 216 169 244 173 180 68Z" fill="url(#tree-gradient)" stroke="#98B7A4" strokeOpacity=".32" strokeWidth="1.2" />
						<path d="m179 95-27 70h22l-39 66h27l-48 75 56-12-5 92h27l-5-92 56 12-48-75h27l-39-66h22l-27-70Z" fill="url(#tree-light)" fillOpacity=".55" />
						<path d="M164 399h32l15 65h-62l15-65Z" fill="#765441" />
						<path d="M75 342c27 12 66 18 105 18s78-6 105-18" stroke="#C6D7C8" strokeOpacity=".48" strokeWidth="1.2" />
						<defs>
							<linearGradient id="tree-gradient" x1="180" y1="68" x2="180" y2="404" gradientUnits="userSpaceOnUse"><stop stopColor="#315F50" /><stop offset="1" stopColor="#102B2A" /></linearGradient>
							<linearGradient id="tree-light" x1="180" y1="95" x2="180" y2="386" gradientUnits="userSpaceOnUse"><stop stopColor="#F3D78F" stopOpacity=".25" /><stop offset=".54" stopColor="#F3D78F" stopOpacity=".03" /><stop offset="1" stopColor="#F3D78F" stopOpacity=".18" /></linearGradient>
						</defs>
					</svg>
					<div className="tree-ornaments">
						<span className="ornament ornament--one" /><span className="ornament ornament--two" />
						<span className="ornament ornament--three" /><span className="ornament ornament--four" />
						<span className="ornament ornament--five" /><span className="ornament ornament--six" />
						<span className="ornament ornament--seven" /><span className="ornament ornament--eight" />
					</div>
				</div>

				<div className="orbit-lines" aria-hidden="true">
					<svg viewBox="0 0 1000 600" preserveAspectRatio="none">
						<path d="M85 250C250 80 360 430 510 250S760 110 920 240" />
						<path d="M110 445C260 340 360 510 505 350S770 425 900 310" />
					</svg>
				</div>

				<div className="wishes-map" aria-label="Carte des vœux">
					{wishes.map((wish, index) => (
						<motion.button
							key={wish.id}
							className={`wish-star wish-star--${index + 1}`}
							style={{ left: `${wish.x}%`, top: `${wish.y}%` }}
							type="button"
							aria-label={`Découvrir le vœu : ${wish.title}`}
							onClick={() => setSelectedWish(wish)}
							initial={{ opacity: 0, scale: 0.5 }}
							animate={{ opacity: 1, scale: 1 }}
							transition={{ delay: 0.45 + index * 0.12, duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
							whileHover={{ scale: 1.22 }}
							whileTap={{ scale: 0.9 }}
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

			<AnimatePresence>
				{selectedWish && (
					<motion.div
						className="wish-modal-backdrop"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						onClick={() => setSelectedWish(null)}
					>
						<motion.section
							className="wish-card"
							role="dialog"
							aria-modal="true"
							aria-labelledby="wish-title"
							aria-describedby="wish-message"
							onClick={(event) => event.stopPropagation()}
							initial={{ opacity: 0, y: 18, scale: 0.96 }}
							animate={{ opacity: 1, y: 0, scale: 1 }}
							exit={{ opacity: 0, y: 12, scale: 0.97 }}
							transition={{ duration: 0.32, ease: [0.2, 0.8, 0.2, 1] }}
						>
							<div className="wish-card__sparkle" aria-hidden="true">✳</div>
							<p className="wish-card__eyebrow">UN VŒU DANS LE CIEL</p>
							<h2 id="wish-title">{selectedWish.title}</h2>
							<p className="wish-card__message" id="wish-message">{selectedWish.message}</p>
							<div className="wish-card__rule"><span>✦</span></div>
							<button className="wish-card__close" type="button" aria-label="Fermer le vœu" onClick={() => setSelectedWish(null)}>RETOURNER AUX ÉTOILES <span aria-hidden="true">↗</span></button>
						</motion.section>
					</motion.div>
				)}
			</AnimatePresence>
		</main>
	);
}
