import { useEffect, useRef } from 'react';
import { Check, CheckCircle, PersonSimpleRun, X } from '@phosphor-icons/react';

const SNOOZE_MINUTES = 5;
const DEMO_REMINDER = {
  name: 'Pausa de prueba',
  description: 'Parate y estirá el cuerpo un momento.',
  icon: PersonSimpleRun,
};

export default function NotificationBanner({
  notifications,
  onDismiss,
  onSnooze,
  onDone,
  demoStep,
  onDemoDismiss,
  onDemoDone,
}) {
  if (!demoStep && notifications.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 grid w-[calc(100%-2rem)] max-w-[340px] gap-2">
      {demoStep && (
        <ReminderBanner
          reminder={DEMO_REMINDER}
          demoStep={demoStep}
          onDismiss={onDemoDismiss}
          onDone={onDemoDone}
        />
      )}
      {notifications.length > 0 && (
        <ReminderBanner
          reminder={notifications[0]}
          queuedCount={notifications.length - 1}
          onDismiss={onDismiss}
          onSnooze={onSnooze}
          onDone={onDone}
        />
      )}
    </div>
  );
}

function ReminderBanner({ reminder, demoStep, queuedCount, onDismiss, onSnooze, onDone }) {
  const demoActionRef = useRef(null);
  const closeRef = useRef(null);
  const isDemo = Boolean(demoStep);
  const demoCompleted = demoStep === 'completed';

  useEffect(() => {
    if (!demoStep) return;
    const focusTarget = demoStep === 'completed' ? closeRef : demoActionRef;
    focusTarget.current?.focus();
  }, [demoStep]);

  const HabitIcon = demoCompleted ? CheckCircle : reminder.icon;

  return (
    <div
      className="rounded-xl border border-teal bg-surface p-4 shadow-[0_8px_32px_rgba(45,212,191,0.15)]"
      role={isDemo ? 'region' : 'alert'}
      aria-label={isDemo ? 'Pausa de prueba' : undefined}
      onKeyDown={isDemo ? (event) => {
        if (event.key === 'Escape') onDismiss();
      } : undefined}
    >
      <div className="flex items-start gap-2.5">
        <HabitIcon className="mt-1 size-5 shrink-0 text-teal" aria-hidden="true" />
        <div className="min-w-0 flex-1">
          <p className="mb-0.5 text-sm font-semibold text-teal">{reminder.name}</p>
          <p role={isDemo ? 'status' : undefined} className="text-sm text-text-secondary">
            {demoCompleted ? 'Pausa de prueba completada.' : reminder.description}
          </p>
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={() => onDismiss(reminder.id)}
          aria-label={isDemo ? 'Cerrar prueba' : 'Cerrar notificación'}
          className="-mt-1.5 -mr-1.5 grid size-11 shrink-0 cursor-pointer place-items-center rounded-md text-text-muted hover:bg-surface-raised hover:text-text-primary"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>

      {!demoCompleted && (
        <div className="mt-3 flex gap-2">
          <button
            ref={demoActionRef}
            type="button"
            onClick={() => onDone(reminder.id)}
            aria-label={isDemo ? 'Listo, completar pausa de prueba' : undefined}
            className="btn-primary flex min-h-11 items-center justify-center gap-1.5"
          >
            <Check className="size-4" aria-hidden="true" />
            Listo
          </button>
          {!isDemo && (
            <button
              type="button"
              onClick={() => onSnooze(reminder.id)}
              className="btn-secondary min-h-11 text-text-secondary"
            >
              +{SNOOZE_MINUTES} min
            </button>
          )}
        </div>
      )}

      {queuedCount > 0 && (
        <p className="mt-2 text-center text-xs text-text-muted">
          +{queuedCount} recordatorio{queuedCount > 1 ? 's' : ''} más
        </p>
      )}
    </div>
  );
}
