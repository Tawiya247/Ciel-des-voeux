import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it } from 'vitest';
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
});
