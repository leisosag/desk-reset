import { useEffect, useRef } from 'react';
import { X } from '@phosphor-icons/react';

export default function Modal({
  title,
  titleId,
  closeLabel,
  onClose,
  className = 'max-w-md',
  children,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
  }, []);

  function handleBackdropClick(event) {
    const dialog = event.currentTarget;
    if (event.target !== dialog) return;

    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    const { clientX, clientY } = event;
    if (clientX < left || clientX > right || clientY < top || clientY > bottom) {
      dialog.close();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={handleBackdropClick}
      className={`fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] overflow-y-auto overscroll-contain scroll-pt-16 rounded-2xl border border-border bg-surface p-0 text-text-primary shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm ${className}`}
    >
      <header className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-border bg-surface px-5 py-2 sm:px-6">
        <h2 id={titleId} className="text-xl font-semibold tracking-tight">
          {title}
        </h2>
        <form method="dialog">
          <button
            type="submit"
            aria-label={closeLabel}
            className="grid size-11 cursor-pointer place-items-center rounded-lg text-text-secondary hover:bg-surface-raised hover:text-text-primary"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </form>
      </header>
      {children}
    </dialog>
  );
}
