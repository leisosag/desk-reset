import { CaretDown, Check, CheckCircle } from '@phosphor-icons/react';
import CircularProgress from './CircularProgress';
import { formatTime } from '../utils/time';
import { INTERVAL_OPTIONS } from '../data/habits';

const SNOOZE_MINUTES = 5;

export default function HabitCard({
  habit,
  state,
  onToggle,
  onIntervalChange,
  onDone,
  onSnooze,
  activeHours,
  isActiveHours,
  justCompleted,
}) {
  if (!state) return null;

  const { id, icon: HabitIcon, name, description } = habit;
  const { enabled, interval, remaining, snoozed } = state;
  const isDue = enabled && remaining === 0;
  const isCounting = enabled && isActiveHours && !isDue;
  const duration = (snoozed ? SNOOZE_MINUTES : interval) * 60;
  const progress = isDue ? 1 : isCounting ? remaining / duration : 0;
  const headingId = `habit-${id}-heading`;
  const timerLabel = snoozed ? 'Pausa pospuesta' : 'Próxima pausa';

  return (
    <article
      aria-labelledby={headingId}
      className={`habit-card ${isDue ? 'habit-card-due' : ''} ${justCompleted ? 'habit-card-completed' : ''}`}
    >
      <div className="grid grid-cols-[2.25rem_minmax(0,1fr)_2.75rem] items-center gap-x-2.5">
        <span
          className={`grid size-9 place-items-center rounded-lg ${enabled ? 'bg-teal-bg text-teal' : 'bg-surface-raised text-text-secondary'}`}
        >
          <HabitIcon className="size-[19px]" aria-hidden="true" />
        </span>
        <h3 id={headingId} className="text-base leading-tight font-semibold text-text-primary">
          {name}
        </h3>
        <button
          type="button"
          role="switch"
          aria-checked={enabled}
          aria-labelledby={headingId}
          onClick={() => onToggle(id)}
          className="habit-switch"
        >
          <span aria-hidden="true" />
        </button>
      </div>

      <p className="pt-1 text-sm leading-5 text-text-secondary">{description}</p>

      <div className="grid min-h-[84px] grid-cols-[3.5rem_minmax(0,1fr)] items-center gap-3 py-2.5">
        <CircularProgress progress={progress} />
        <div>
          {justCompleted && (
            <p className="flex items-center gap-1.5 text-xs font-medium text-teal">
              <CheckCircle className="size-4 shrink-0" aria-hidden="true" />
              Pausa registrada
            </p>
          )}
          {isCounting ? (
            <>
              {!justCompleted && <p className="text-xs text-text-muted">{timerLabel}</p>}
              <p
                role="timer"
                aria-label={timerLabel}
                className="text-[34px] leading-none font-semibold tracking-tight text-text-primary tabular-nums"
              >
                {formatTime(remaining)}
              </p>
            </>
          ) : isDue ? (
            <p className="text-xl leading-tight font-semibold text-teal">Pausa pendiente</p>
          ) : enabled ? (
            <>
              <p className="text-xs text-text-muted">Retoma a las</p>
              <p className="text-[28px] leading-none font-semibold tracking-tight text-text-secondary tabular-nums">
                {activeHours.start}
              </p>
            </>
          ) : (
            <p className="text-xl leading-tight font-medium text-text-secondary">
              Desactivado
            </p>
          )}
        </div>
      </div>

      <label className="flex items-center justify-between gap-3 border-t border-border pt-2 text-sm text-text-secondary">
        <span>Intervalo</span>
        <span className="relative shrink-0">
          <select
            aria-label={`Intervalo de ${name}`}
            value={interval}
            onChange={(event) => onIntervalChange(id, Number(event.target.value))}
            className="dashboard-select appearance-none pr-9 pl-3"
          >
            {INTERVAL_OPTIONS.map((minutes) => (
              <option key={minutes} value={minutes}>{minutes} min</option>
            ))}
          </select>
          <CaretDown
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-3 size-3.5 -translate-y-1/2 text-text-muted"
          />
        </span>
      </label>

      {isDue && (
        <div className="mt-2 flex gap-2">
          <button
            type="button"
            onClick={() => onDone(id)}
            className="btn-primary flex min-h-11 items-center justify-center gap-1.5"
          >
            <Check className="size-4" aria-hidden="true" />
            Listo
          </button>
          <button
            type="button"
            onClick={() => onSnooze(id)}
            className="btn-secondary min-h-11 text-text-primary"
          >
            Posponer {SNOOZE_MINUTES} min
          </button>
        </div>
      )}
    </article>
  );
}
