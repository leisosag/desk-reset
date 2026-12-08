import { useEffect, useRef } from 'react';
import { X } from '@phosphor-icons/react';
import { HABITS } from '../data/habits';

export default function SummaryModal({ habitStates, totalCompleted, onClose }) {
  const dialogRef = useRef(null);
  const completedHabits = HABITS.map((habit) => ({
    habit,
    count: habitStates[habit.id]?.completedToday ?? 0,
  }))
    .filter(({ count }) => count > 0)
    .sort((first, second) => second.count - first.count);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
  }, []);

  function handleBackdropClick(event) {
    const dialog = event.currentTarget;
    if (event.target !== dialog) return;

    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    const { clientX, clientY } = event;
    if (
      clientX < left ||
      clientX > right ||
      clientY < top ||
      clientY > bottom
    ) {
      dialog.close();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="daily-summary-title"
      onClose={onClose}
      onClick={handleBackdropClick}
      className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto overscroll-contain rounded-2xl border border-border bg-surface p-0 text-text-primary shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    >
      <header className="sticky top-0 flex items-center justify-between gap-3 border-b border-border bg-surface px-5 py-2 sm:px-6">
        <h2
          id="daily-summary-title"
          className="text-xl font-semibold tracking-tight"
        >
          Resumen del día
        </h2>
        <form method="dialog">
          <button
            type="submit"
            aria-label="Cerrar resumen"
            className="grid size-11 cursor-pointer place-items-center rounded-lg text-text-secondary hover:bg-surface-raised hover:text-text-primary"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </form>
      </header>

      <div className="px-5 pt-5 pb-6 sm:px-6">
        <p className="flex flex-wrap items-baseline gap-x-3">
          <span className="text-5xl leading-none font-semibold tracking-tight text-teal tabular-nums">
            {totalCompleted}
          </span>{' '}
          <span className="text-sm font-medium text-text-secondary">
            {totalCompleted === 1 ? 'pausa completada' : 'pausas completadas'}
          </span>
        </p>

        {completedHabits.length === 0 ? (
          <p className="mt-5 border-t border-border pt-4 text-sm leading-relaxed text-text-muted">
            Tus pausas completadas van a aparecer acá.
          </p>
        ) : (
          <section
            className="mt-6 border-t border-border pt-4"
            aria-labelledby="summary-habits-title"
          >
            <h3
              id="summary-habits-title"
              className="text-sm font-medium text-text-secondary"
            >
              Por hábito
            </h3>
            <ul className="mt-1 divide-y divide-border">
              {completedHabits.map(({ habit, count }) => {
                const HabitIcon = habit.icon;

                return (
                  <li
                    key={habit.id}
                    className="flex min-h-12 items-center justify-between gap-3 py-2 text-sm"
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-teal-bg text-teal">
                        <HabitIcon className="size-[18px]" aria-hidden="true" />
                      </span>
                      {habit.name}
                    </span>
                    <span className="shrink-0 text-text-secondary tabular-nums">
                      <strong className="font-semibold text-text-primary">
                        {count}
                      </strong>{' '}
                      {count === 1 ? 'pausa' : 'pausas'}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        <div className="h-px bg-border my-4" />
        <p className="font-mono text-xs text-text-muted text-center">
          {totalCompleted === 0
            ? 'Mañana es otro día'
            : totalCompleted < 5
              ? '¡Buen comienzo!'
              : '¡Excelente jornada!'}
        </p>
      </div>
    </dialog>
  );
}
