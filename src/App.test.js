import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('the campaign links to the matching catalog category', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /sound, der/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Audio entdecken' })).toHaveAttribute('href', '/produkte?kategorie=audio');
    fireEvent.click(screen.getByRole('button', { name: 'Gaming anzeigen' }));
    expect(screen.getByRole('link', { name: 'Gaming entdecken' })).toHaveAttribute('href', '/produkte?kategorie=gaming');
});
