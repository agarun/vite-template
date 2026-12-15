import { QueryClientProvider } from '@tanstack/react-query';
import { createMemoryHistory, RouterProvider } from '@tanstack/react-router';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { createAppQueryClient, createAppRouter } from '../src/router';

function renderApp(initialPath = '/') {
  const queryClient = createAppQueryClient();
  const router = createAppRouter({
    queryClient,
    history: createMemoryHistory({ initialEntries: [initialPath] }),
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}

describe('web app', () => {
  it('renders stack info from TanStack Query on the home route', async () => {
    renderApp('/');

    expect(await screen.findByRole('heading', { name: 'Starter' })).toBeInTheDocument();
    expect(await screen.findByText(/Vite 8 \(Rolldown\)/)).toBeInTheDocument();
  });

  it('navigates to the about route', async () => {
    const user = userEvent.setup();
    renderApp('/');

    await screen.findByRole('heading', { name: 'Starter' });
    await user.click(screen.getByRole('link', { name: 'About' }));

    expect(await screen.findByRole('heading', { name: 'About' })).toBeInTheDocument();
  });
});
