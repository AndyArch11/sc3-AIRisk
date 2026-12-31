import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import BackToTopButton from './BackToTopButton';

test('shows the button after scrolling and invokes its action', () => {
    const originalScrollY = Object.getOwnPropertyDescriptor(window, 'scrollY');
    const onClick = vi.fn();
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 });

    try {
        const { unmount } = render(<BackToTopButton onClick={onClick} title="Back to top of page" />);
        expect(screen.queryByRole('button')).not.toBeInTheDocument();
        Object.defineProperty(window, 'scrollY', { configurable: true, value: 201 });
        fireEvent.scroll(window);
        fireEvent.click(screen.getByRole('button', { name: 'Back to top' }));
        expect(onClick).toHaveBeenCalledOnce();
        unmount();
    } finally {
        Object.defineProperty(window, 'scrollY', originalScrollY);
    }
});
