import { Button, Dialog, DialogClose } from '@starter/ui';
import { space } from '@starter/ui/tokens.stylex';
import * as stylex from '@stylexjs/stylex';
import { queryOptions, useQuery } from '@tanstack/react-query';
import { createFileRoute } from '@tanstack/react-router';

const styles = stylex.create({
  actions: {
    marginTop: space.lg,
  },
});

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
      <div {...stylex.props(styles.actions)}>
        <Dialog
          description="Dialog primitive built with Base UI and styled with StyleX."
          title="UI Library"
          trigger={<Button variant="secondary">Open dialog</Button>}
        >
          <DialogClose render={<Button>Close</Button>} />
        </Dialog>
      </div>
    </section>
  );
}

export const Route = createFileRoute('/')({
  loader: ({ context }) =>
    context.queryClient.query({ ...stackInfoQueryOptions, staleTime: 'static' }),
  component: HomePage,
});
