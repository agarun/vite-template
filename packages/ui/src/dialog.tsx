import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import * as stylex from '@stylexjs/stylex';
import type { ReactElement, ReactNode } from 'react';
import { colors, radius, space } from './tokens.stylex';

export interface DialogProps {
  children: ReactNode;
  description?: string;
  title: string;
  trigger: ReactElement;
}

const styles = stylex.create({
  backdrop: {
    position: 'fixed',
    inset: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
  },
  popup: {
    position: 'fixed',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 'min(92vw, 440px)',
    padding: space.xl,
    borderRadius: radius.lg,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: colors.border,
    backgroundColor: colors.bg,
    color: colors.text,
    boxShadow: '0 16px 40px rgba(0, 0, 0, 0.2)',
  },
  title: {
    margin: 0,
    fontSize: '1.125rem',
    fontWeight: 600,
  },
  description: {
    marginTop: space.sm,
    marginBottom: space.lg,
    color: colors.textMuted,
    fontSize: '0.9375rem',
  },
  body: {
    display: 'flex',
    flexDirection: 'column',
    gap: space.md,
  },
});

export function Dialog({ children, description, title, trigger }: DialogProps) {
  return (
    <BaseDialog.Root>
      <BaseDialog.Trigger render={trigger} />
      <BaseDialog.Portal>
        <BaseDialog.Backdrop {...stylex.props(styles.backdrop)} />
        <BaseDialog.Popup {...stylex.props(styles.popup)}>
          <BaseDialog.Title {...stylex.props(styles.title)}>{title}</BaseDialog.Title>
          {description ? (
            <BaseDialog.Description {...stylex.props(styles.description)}>
              {description}
            </BaseDialog.Description>
          ) : null}
          <div {...stylex.props(styles.body)}>{children}</div>
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}

export const DialogClose = BaseDialog.Close;
