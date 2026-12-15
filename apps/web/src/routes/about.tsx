import { createFileRoute } from '@tanstack/react-router';

function AboutPage() {
  return (
    <section>
      <h1>About</h1>
      <p>Replace these routes with your application pages.</p>
    </section>
  );
}

export const Route = createFileRoute('/about')({
  component: AboutPage,
});
