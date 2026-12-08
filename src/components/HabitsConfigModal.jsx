import { Check } from '@phosphor-icons/react';
import { HABITS } from '../data/habits';
import Modal from './Modal';

const CATEGORIES = [...new Set(HABITS.map((habit) => habit.category))];

export default function HabitsConfigModal({ visibleHabits, onToggle, onClose }) {
  return (
    <Modal
      title="Gestionar hábitos"
      titleId="manage-habits-title"
      closeLabel="Cerrar configuración"
      className="max-w-lg"
      onClose={onClose}
    >
      <div className="grid gap-5 px-5 pt-4 pb-6 sm:grid-cols-2 sm:px-6">
        {CATEGORIES.map((category) => (
          <fieldset key={category} className="min-w-0">
            <legend className="mb-1 text-xs font-medium tracking-wide text-text-muted uppercase">
              {category}
            </legend>
            {HABITS.filter((habit) => habit.category === category).map((habit) => {
              const HabitIcon = habit.icon;

              return (
                <label
                  key={habit.id}
                  className="relative flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm hover:bg-surface-raised has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-teal"
                >
                  <input
                    type="checkbox"
                    checked={visibleHabits.has(habit.id)}
                    onChange={() => onToggle(habit.id)}
                    className="peer sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className="grid size-[18px] shrink-0 place-items-center rounded border border-control-border text-transparent peer-checked:border-teal peer-checked:bg-teal peer-checked:text-base"
                  >
                    <Check className="size-3.5" weight="bold" />
                  </span>
                  <HabitIcon className="size-4 shrink-0 text-text-muted" aria-hidden="true" />
                  {habit.name}
                </label>
              );
            })}
          </fieldset>
        ))}
      </div>
    </Modal>
  );
}
