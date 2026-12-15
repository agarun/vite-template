import { cn } from '@starter/shared';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { createRootRouteWithContext, Link, Outlet } from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';
import type { RouterContext } from '../router';

function RootLayout() {
  return (
    <div className="shell">
      <nav aria-label="Main navigation" className="nav">
        <Link activeProps={{ className: cn('nav-link', 'active') }} className="nav-link" to="/">
          Home
        </Link>
        <Link
          activeProps={{ className: cn('nav-link', 'active') }}
          className="nav-link"
          to="/about"
        >
          About
        </Link>
      </nav>
      <main>
        <Outlet />
      </main>
      {import.meta.env.MODE === 'development' ? (
        <>
          <ReactQueryDevtools buttonPosition="bottom-left" />
          <TanStackRouterDevtools position="bottom-right" />
        </>
      ) : null}
    </div>
  );
}

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RootLayout,
});
