import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle,
  Clock,
  Gear,
  Heart,
  Moon,
  Play,
  SunHorizon,
  Timer,
} from '@phosphor-icons/react';
import { HABITS } from './data/habits';
import { useHabits } from './hooks/useHabits';
import HabitCard from './components/HabitCard';
import NotificationBanner from './components/NotificationBanner';
import NotificationPermission from './components/NotificationPermission';
import TimeSelect from './components/TimeSelect';
import SummaryModal from './components/SummaryModal';
import HabitsConfigModal from './components/HabitsConfigModal';

const COMPLETION_FEEDBACK_MS = 3200;

export default function App() {
  const {
    habitStates,
    notifications,
    dndManual,
    enabledCount,
    totalCompleted,
    toggle,
    setInterval,
    markDone,
    snooze,
    dismiss,
    toggleDnd,
    activeHours,
    setActiveHours,
    isActiveHours,
    showSummary,
    openSummary,
    closeSummary,
    visibleHabits,
    toggleVisibility,
  } = useHabits();
  const [showConfig, setShowConfig] = useState(false);
  const [recentCompletion, setRecentCompletion] = useState(null);
  const [demoStep, setDemoStep] = useState(null);
  const demoTriggerRef = useRef(null);
  const configTriggerRef = useRef(null);

  useEffect(() => {
    if (!recentCompletion) return;

    const timeout = window.setTimeout(
      () => setRecentCompletion(null),
      COMPLETION_FEEDBACK_MS,
    );
    return () => window.clearTimeout(timeout);
  }, [recentCompletion]);

  function handleDone(id) {
    markDone(id);
    const habit = HABITS.find((item) => item.id === id);
    setRecentCompletion(habit ? { id, name: habit.name } : null);
  }

  function closeDemo() {
    setDemoStep(null);
    demoTriggerRef.current?.focus();
  }

  function closeConfig() {
    setShowConfig(false);
    if (document.activeElement === document.body) {
      configTriggerRef.current?.focus();
    }
  }

  const dayStatus = !isActiveHours
    ? 'Fuera de horario'
    : dndManual
      ? 'Avisos silenciados'
      : 'Jornada activa';
  const dayIsActive = isActiveHours && !dndManual;

  return (
    <>
      <NotificationBanner
        notifications={notifications}
        onDismiss={dismiss}
        onSnooze={snooze}
        onDone={handleDone}
        demoStep={demoStep}
        onDemoDismiss={closeDemo}
        onDemoDone={() => setDemoStep('completed')}
      />
      <p className="sr-only" role="status" aria-atomic="true">
        {recentCompletion && `${recentCompletion.name}. Pausa registrada.`}
      </p>

      <div className="mx-auto max-w-[1080px] px-4 pt-7 pb-8 sm:px-8 sm:pt-11">
        <header className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-teal-bg text-teal">
                <Timer className="size-6" aria-hidden="true" />
              </span>
              <h1 className="text-4xl leading-none font-semibold tracking-tight text-text-primary sm:text-[44px]">
                Desk Reset
              </h1>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary">
              Pausas breves para cuidarte mientras trabajás.
            </p>
          </div>
          <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1">
            <button
              ref={configTriggerRef}
              type="button"
              onClick={() => setShowConfig(true)}
              className="dashboard-control"
            >
              <Gear className="size-[18px]" aria-hidden="true" />
              Gestionar hábitos
            </button>
            <button
              ref={demoTriggerRef}
              type="button"
              aria-expanded={demoStep !== null}
              onClick={() => setDemoStep('preview')}
              className="flex min-h-11 cursor-pointer items-center gap-2 rounded-md px-1.5 text-sm font-medium text-teal hover:underline"
            >
              <Play className="size-4" aria-hidden="true" />
              Probar una pausa
            </button>
          </div>
        </header>

        <main>
          <section
            aria-label="Jornada laboral"
            className="mt-6 mb-6 flex flex-wrap items-center gap-x-5 gap-y-1 border-y border-border py-2 sm:mt-8 sm:px-3"
          >
            <div className="flex min-h-11 items-center gap-2.5">
              <span
                aria-hidden="true"
                className={`size-2 rounded-full ${dayIsActive ? 'bg-teal' : 'bg-text-muted'}`}
              />
              <p
                className="text-sm font-medium text-text-primary"
                role="status"
              >
                {dayStatus}
              </p>
            </div>

            <div
              role="group"
              aria-label="Horario laboral"
              className="flex items-center gap-1 text-text-secondary"
            >
              <Clock className="mr-1 size-4" aria-hidden="true" />
              <TimeSelect
                label="Hora de inicio de la jornada"
                value={activeHours.start}
                onChange={(start) =>
                  setActiveHours((prev) => ({ ...prev, start }))
                }
              />
              <span aria-hidden="true">–</span>
              <TimeSelect
                label="Hora de fin de la jornada"
                value={activeHours.end}
                onChange={(end) => setActiveHours((prev) => ({ ...prev, end }))}
              />
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 sm:ml-auto">
              <NotificationPermission />
              <button
                type="button"
                onClick={toggleDnd}
                aria-pressed={dndManual}
                className="dashboard-control"
              >
                <Moon className="size-4" aria-hidden="true" />
                No molestar
              </button>
            </div>
          </section>

          <section aria-labelledby="habits-heading">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-x-4">
              <div className="flex min-h-11 flex-wrap items-center gap-x-2.5">
                <h2
                  id="habits-heading"
                  className="text-xl font-semibold tracking-tight text-text-primary"
                >
                  Tus hábitos
                </h2>
                <span className="text-sm text-text-muted">
                  {enabledCount} {enabledCount === 1 ? 'activo' : 'activos'}
                </span>
              </div>
              <button
                type="button"
                onClick={openSummary}
                className="flex min-h-11 cursor-pointer items-center gap-2 rounded-md px-1 text-sm font-medium text-teal hover:underline"
              >
                <CheckCircle className="size-[18px]" aria-hidden="true" />
                {totalCompleted}{' '}
                {totalCompleted === 1
                  ? 'pausa completada'
                  : 'pausas completadas'}{' '}
                hoy
              </button>
            </div>

            {visibleHabits.size === 0 ? (
              <div className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-surface px-5 py-14 text-center">
                <SunHorizon className="size-9 text-teal" aria-hidden="true" />
                <p className="font-medium text-text-primary">
                  Todavía no elegiste hábitos
                </p>
                <p className="max-w-xs text-sm text-text-secondary">
                  Elegí los hábitos que querés ver durante tu jornada.
                </p>
                <button
                  type="button"
                  onClick={() => setShowConfig(true)}
                  className="dashboard-control mt-1"
                >
                  <Gear className="size-[18px]" aria-hidden="true" />
                  Gestionar hábitos
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 min-[600px]:grid-cols-2 min-[960px]:grid-cols-3">
                {HABITS.filter((habit) => visibleHabits.has(habit.id)).map(
                  (habit) => (
                    <HabitCard
                      key={habit.id}
                      habit={habit}
                      state={habitStates[habit.id]}
                      onToggle={toggle}
                      onIntervalChange={setInterval}
                      onDone={handleDone}
                      onSnooze={snooze}
                      isActiveHours={isActiveHours}
                      activeHours={activeHours}
                      justCompleted={recentCompletion?.id === habit.id}
                    />
                  ),
                )}
              </div>
            )}
          </section>
        </main>

        <footer className="mt-20 text-center">
          <p className="font-mono text-xs text-muted">
            Los hábitos pequeños hacen la diferencia
          </p>
          <p className="text-xs text-muted mt-3 flex items-center justify-center gap-1">
            Made with <Heart className="size-3 text-teal fill-teal mb-1" /> by
            Lei
          </p>
        </footer>
      </div>

      {showSummary && (
        <SummaryModal
          habitStates={habitStates}
          totalCompleted={totalCompleted}
          onClose={closeSummary}
        />
      )}

      {showConfig && (
        <HabitsConfigModal
          visibleHabits={visibleHabits}
          onToggle={toggleVisibility}
          onClose={closeConfig}
        />
      )}
    </>
  );
}
