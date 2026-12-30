import { beforeEach, describe, expect, it } from 'vitest';
import { demoStorage, initializeDemoData } from './demoStorage';

// Mock minimal de localStorage para entorno Node en Vitest
const createLocalStorageMock = () => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => (key in store ? store[key] : null),
    setItem: (key: string, value: string) => {
      store[key] = String(value);
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
};

describe('demoStorage', () => {
  beforeEach(() => {
    Object.defineProperty(globalThis, 'localStorage', {
      value: createLocalStorageMock(),
      writable: true,
    });
  });

  it('inicializa materias, fechas y tareas de ejemplo', async () => {
    initializeDemoData();
    const subjects = await demoStorage.getSubjects();
    const dates = await demoStorage.getDates();
    const tasks = await demoStorage.getTasks();

    expect(subjects.length).toBeGreaterThanOrEqual(3);
    expect(dates.length).toBeGreaterThanOrEqual(3);
    expect(tasks.length).toBeGreaterThanOrEqual(1);
  });

  it('crea y ordena fechas importantes calculando days_remaining e is_overdue', async () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const dd = String(tomorrow.getDate()).padStart(2, '0');

    const created = await demoStorage.createDate({
      title: 'Parcial de Prueba',
      description: 'Repasar unidad 1',
      event_date: `${yyyy}-${mm}-${dd}`,
      subject_id: null,
    });

    expect(created.title).toBe('Parcial de Prueba');
    expect(created.is_overdue).toBe(false);
    expect(created.days_remaining).toBe(1);
  });

  it('crea, alterna y elimina tareas correctamente', async () => {
    const task = await demoStorage.createTask({
      title: 'Resolver guía 1',
      description: 'Ejercicios 1 al 5',
      subject_id: null,
      due_date: null,
    });

    expect(task.is_completed).toBe(false);

    const toggled = await demoStorage.toggleTask(task.id, true);
    expect(toggled.is_completed).toBe(true);

    await demoStorage.deleteTask(task.id);
    const allTasks = await demoStorage.getTasks();
    expect(allTasks.some((t) => t.id === task.id)).toBe(false);
  });
});
