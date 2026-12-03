'use client';
import * as React from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/cupertino/cn';
import { cf, spring } from '@/styles/cupertino/cupertino.tokens';
import { useCupertino } from './root';

export interface MacSheetProps {
  open: boolean;
  /** Cancel, Esc and the default action close through this. Outside clicks never do (macOS). */
  onOpenChange: (open: boolean) => void;
  /** `headline` emphasized, also the dialog's accessible name. */
  title: string;
  /** Bottom trailing buttons in macOS order: Cancel (bordered) first, the default action (MacButton variant default) last. */
  footer: React.ReactNode;
  /** Return runs this unless focus is on a button or a multi-line field; `defaultDisabled` blocks it. */
  onDefaultAction?: () => void;
  defaultDisabled?: boolean;
  /** Called with the closing reason before onOpenChange(false); Esc = 'cancel'. */
  onCancel?: () => void;
  children: React.ReactNode;
  className?: string;
}

/**
 * Focus goes back to whatever had it when `open` turned true (v2.3.0 fix). Radix returns focus only
 * to a Dialog.Trigger; a sheet or alert opened from a menu, shortcut or toolbar item has none.
 * Pass the result to Dialog.Content `onCloseAutoFocus`.
 */
export function useReturnFocus(open: boolean) {
  const opener = React.useRef<HTMLElement | null>(null);
  React.useLayoutEffect(() => {
    if (open) opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  }, [open]);
  return (e: Event) => {
    e.preventDefault();
    if (opener.current?.isConnected) opener.current.focus();
  };
}

/**
 * macOS window-modal sheet (components-macos/presentation.md, v2.3.0, R38).
 * Slides down from under the toolbar (spring 'sheet'), scrim dims the window below the toolbar,
 * the toolbar and everything behind are inert. Radius radiusMacOS.sheet (16, kit), width
 * layout.macos.sheet (480, estimate), kit sheet shadow (`data-variant="sheet"` glass, macosSheet).
 * Esc = Cancel, Return = default action, focus trapped, focus returns to the opener on close.
 * Reduced Motion: crossfade (transitions.sheetPresent.reducedMotion).
 */
export function MacSheet({ open, onOpenChange, title, footer, onDefaultAction, defaultDisabled, onCancel, children, className }: MacSheetProps) {
  const { reducedMotion } = useCupertino();
  const fade = { duration: cf.transitions.sheetPresent.reducedMotion.durationMs / 1000 };
  const move = reducedMotion ? fade : spring('sheet');
  const cancel = () => { onCancel?.(); onOpenChange(false); };
  const returnFocus = useReturnFocus(open);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== 'Enter' || e.defaultPrevented || e.nativeEvent.isComposing) return;
    const t = e.target as HTMLElement;
    if (t instanceof HTMLButtonElement || t instanceof HTMLTextAreaElement || t.isContentEditable || t.getAttribute('role') === 'button') return;
    e.preventDefault();
    if (!defaultDisabled) onDefaultAction?.();
  };

  return (
    <Dialog.Root open={open} onOpenChange={(o) => (o ? onOpenChange(true) : cancel())}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div className="fixed inset-x-0 bottom-0 top-[var(--cf-bar-height)] z-[55] bg-scrim"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={move} />
            </Dialog.Overlay>
            {/* The clip starts at the toolbar's bottom edge, so the sheet comes out from under it. */}
            <div className="pointer-events-none fixed inset-x-0 bottom-0 top-[var(--cf-bar-height)] z-[56] flex justify-center overflow-hidden px-[var(--cf-margin)]">
              <Dialog.Content asChild forceMount aria-describedby={undefined}
                onPointerDownOutside={(e) => e.preventDefault()}
                onInteractOutside={(e) => e.preventDefault()}
                onEscapeKeyDown={(e) => { e.preventDefault(); cancel(); }}
                onCloseAutoFocus={returnFocus}
                onKeyDown={onKeyDown}>
                <motion.div
                  data-cf-elevated data-variant="sheet"
                  initial={reducedMotion ? { opacity: 0 } : { y: '-105%' }}
                  animate={reducedMotion ? { opacity: 1 } : { y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { y: '-105%' }}
                  transition={move}
                  className={cn('cf-glass squircle pointer-events-auto flex max-h-full w-[var(--cf-sheet-w)] max-w-full flex-col self-start rounded-sheet outline-none', className)}>
                  <Dialog.Title className="px-xl pt-xl text-headline emphasized text-label">{title}</Dialog.Title>
                  <div className="min-h-0 flex-1 overflow-y-auto px-xl pb-lg pt-md">{children}</div>
                  <div className="flex items-center justify-end gap-md px-xl pb-xl">{footer}</div>
                </motion.div>
              </Dialog.Content>
            </div>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
