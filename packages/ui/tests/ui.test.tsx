import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button, Dialog, DialogClose } from '../src/index';

describe('ui primitives', () => {
  it('invokes onClick on Button', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(<Button onClick={onClick}>Save</Button>);
    await user.click(screen.getByRole('button', { name: 'Save' }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('opens and closes Dialog via Base UI trigger and close control', async () => {
    const user = userEvent.setup();

    render(
      <Dialog
        description="Confirm action"
        title="Settings"
        trigger={<Button variant="secondary">Open dialog</Button>}
      >
        <DialogClose render={<Button>Close</Button>} />
      </Dialog>
    );

    await user.click(screen.getByRole('button', { name: 'Open dialog' }));
    expect(await screen.findByRole('dialog', { name: 'Settings' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Close' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
