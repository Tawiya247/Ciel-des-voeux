import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import MessageSky from './MessageSky';

afterEach(cleanup);

describe('MessageSky', () => {
	it('reveals a greeting when a star is selected and closes it on request', async () => {
		render(<MessageSky />);

		fireEvent.click(screen.getByRole('button', { name: /découvrir le vœu : famille/i }));
		expect(screen.getByRole('dialog')).toHaveTextContent(/que votre maison/i);

		fireEvent.click(screen.getByRole('button', { name: /fermer le vœu/i }));
		await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
	});

	it('uses the supplied illustrated tree with gifts', () => {
		render(<MessageSky />);
		expect(screen.getByRole('img', { name: /sapin de noël décoré avec ses cadeaux/i }))
			.toHaveAttribute('src', '/images/green%20christmas%20tree.png');
	});

	it('keeps the wishes as fixed lights without a moving garland', () => {
		render(<MessageSky />);
		expect(document.querySelector('.wishes-garland')).not.toBeInTheDocument();
	});

	it('keeps the five wishes fixed on both sides of the tree', () => {
		render(<MessageSky />);
		const familyWish = screen.getByRole('button', { name: /découvrir le vœu : famille/i });
		expect(familyWish.style.left).toBe('38%');
		expect(familyWish.style.top).toBe('38%');
		expect(familyWish.style.transform).toBe('');
	});

	it('offers a sixth wish about hope', () => {
		render(<MessageSky />);
		expect(screen.getByRole('button', { name: /découvrir le vœu : espoir/i })).toHaveStyle({ top: '60%' });
		expect(screen.getByRole('button', { name: /découvrir le vœu : paix/i })).toHaveStyle({ top: '60%' });
	});

	it('keeps the middle wishes spaced between the top and bottom rows', () => {
		render(<MessageSky />);
		expect(screen.getByRole('button', { name: /découvrir le vœu : amitié/i })).toHaveStyle({ top: '49%' });
		expect(screen.getByRole('button', { name: /découvrir le vœu : petites joies/i })).toHaveStyle({ top: '49%' });
	});

	it('does not expose a sound toggle because audio starts safely after a gesture', () => {
		render(<MessageSky />);
		expect(screen.queryByRole('button', { name: /activer le son|couper le son/i })).not.toBeInTheDocument();
	});

	it('starts Santa and looping bells after the first user gesture', async () => {
		const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined);
		render(<MessageSky />);

		expect(play).not.toHaveBeenCalled();
		fireEvent.pointerDown(window);

		await waitFor(() => expect(play).toHaveBeenCalledTimes(2));
		const bells = document.querySelector('audio[src="/sounds/sleigh-loop.mp3"]');
		expect(bells).toHaveProperty('loop', true);
		play.mockRestore();
	});

	it('plays Santa’s laugh every time a wish box is closed after audio starts', async () => {
		const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined);
		render(<MessageSky />);
		fireEvent.pointerDown(window);
		await waitFor(() => expect(play).toHaveBeenCalledTimes(2));

		const laugh = document.querySelector<HTMLAudioElement>('audio[src="/sounds/santa-laugh.mp3"]');
		expect(laugh).toBeTruthy();
		play.mockClear();
		fireEvent.click(screen.getByRole('button', { name: /découvrir le vœu : famille/i }));
		expect(play).toHaveBeenCalledTimes(1);

		play.mockClear();
		fireEvent.click(screen.getByRole('button', { name: /fermer le vœu/i }));

		expect(play).toHaveBeenCalledTimes(1);
		expect(laugh?.volume).toBe(0.22);
		play.mockRestore();
	});

	it('retries blocked audio on the next gesture and schedules occasional laughs', async () => {
		const play = vi.spyOn(HTMLMediaElement.prototype, 'play')
			.mockRejectedValueOnce(new Error('blocked'))
			.mockResolvedValue(undefined);
		render(<MessageSky />);

		fireEvent.pointerDown(window);
		await waitFor(() => expect(play).toHaveBeenCalledTimes(2));
		fireEvent.pointerDown(window);

		await waitFor(() => expect(play).toHaveBeenCalledTimes(3));
		play.mockRestore();
	});
});
