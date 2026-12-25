import { cleanup, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it } from 'vitest';
import WinterDecor from './WinterDecor';

afterEach(cleanup);

describe('WinterDecor', () => {
	it('announces Santa’s sleigh without adding a second gift stack', () => {
		render(<WinterDecor />);

		expect(screen.getByRole('img', { name: /père noël.*traîneau/i })).toBeInTheDocument();
		expect(screen.queryByRole('img', { name: /cadeaux.*sapin/i })).not.toBeInTheDocument();
	});
});
