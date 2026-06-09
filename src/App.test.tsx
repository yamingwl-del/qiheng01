import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';

import App from '@/App';
import { useSiteStore } from '@/store/siteStore';

describe('App', () => {
  beforeEach(() => {
    window.history.pushState({}, '', '/');
    useSiteStore.setState({ locale: 'en', selectedCategory: 'all' });
  });

  it('renders the homepage and toggles to Chinese', () => {
    render(<App />);

    expect(
      screen.getByText(/Stainless steel cutlery designed for wholesale/i),
    ).toBeInTheDocument();

    fireEvent.click(screen.getAllByRole('button', { name: '中文' })[0]);

    expect(screen.getByText(/专为批发、酒店与自有品牌采购打造/)).toBeInTheDocument();
  });

  it('navigates to the products page', () => {
    render(<App />);

    fireEvent.click(screen.getAllByRole('link', { name: 'Products' })[0]);

    expect(screen.getByText(/Full range product matrix for export buyers/i)).toBeInTheDocument();
  });
});
