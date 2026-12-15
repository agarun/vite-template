import { Button, Dialog, DialogClose } from '@starter/ui';
import { queryOptions, useQuery } from '@tanstack/react-query';
import { createFileRoute } from '@tanstack/react-router';

export const stackInfoQueryOptions = queryOptions({
  queryKey: ['stack-info'],
  queryFn: () =>
    Promise.resolve({
      bundler: 'Vite 8 (Rolldown)',
      framework: 'React 19',
      routing: 'TanStack Router',
      data: 'TanStack Query',
      ui: 'StyleX + Base UI',
      tooling: 'Oxc (oxlint + oxfmt)',
    }),
});

function HomePage() {
  const { data } = useQuery(stackInfoQueryOptions);

  return (
    <section>
      <h1>Starter</h1>
      {data ? (
        <ul>
          <li>Bundler: {data.bundler}</li>
          <li>Framework: {data.framework}</li>
          <li>Routing: {data.routing}</li>
          <li>Data: {data.data}</li>
          <li>UI: {data.ui}</li>
          <li>Tooling: {data.tooling}</li>
        </ul>
      ) : null}
      <Dialog
        description="Dialog primitive built with Base UI and styled with StyleX."
        title="UI Library"
        trigger={<Button variant="secondary">Open dialog</Button>}
      >
        <DialogClose render={<Button>Close</Button>} />
      </Dialog>
    </section>
  );
}

export const Route = createFileRoute('/')({
  loader: ({ context }) => context.queryClient.ensureQueryData(stackInfoQueryOptions),
  component: HomePage,
});
