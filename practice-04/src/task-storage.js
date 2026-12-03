const STORAGE_VERSION = 1;

export function isValidTaskList(value) {
  if (!Array.isArray(value)) {
    return false;
  }

  const ids = new Set();

  for (const task of value) {
    if (!task || typeof task !== "object") {
      return false;
    }

    if (
      !Number.isSafeInteger(task.id) ||
      task.id <= 0 ||
      ids.has(task.id)
    ) {
      return false;
    }

    ids.add(task.id);

    if (
      typeof task.title !== "string" ||
      task.title.trim().length === 0 ||
      task.title !== task.title.trim() ||
      task.title.length > 100
    ) {
      return false;
    }

    if (typeof task.completed !== "boolean") {
      return false;
    }

    if (!["low", "medium", "high"].includes(task.priority)) {
      return false;
    }
  }

  return true;
}

export function loadTasks(storage, key, fallbackTasks) {
  const fallback = fallbackTasks.map(task => ({ ...task }));

  try {
    const raw = storage.getItem(key);

    if (raw === null) {
      return {
        ok: true,
        source: "initial",
        tasks: fallback
      };
    }

    const parsed = JSON.parse(raw);

    if (
      !parsed ||
      parsed.version !== STORAGE_VERSION ||
      !isValidTaskList(parsed.tasks)
    ) {
      return {
        ok: false,
        source: "fallback",
        tasks: fallback,
        error: "Сохранённые данные имеют неправильный формат"
      };
    }

    return {
      ok: true,
      source: "storage",
      tasks: parsed.tasks.map(task => ({ ...task }))
    };
  } catch (error) {
    return {
      ok: false,
      source: "fallback",
      tasks: fallback,
      error: "Ошибка чтения хранилища: " + error.message
    };
  }
}

export function saveTasks(storage, key, tasks) {
  if (!isValidTaskList(tasks)) {
    return {
      ok: false,
      error: "Нельзя сохранить некорректный список задач"
    };
  }

  try {
    const data = {
      version: STORAGE_VERSION,
      tasks
    };

    storage.setItem(key, JSON.stringify(data));

    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      error: "Ошибка сохранения: " + error.message
    };
  }
}

export function removeSavedTasks(storage, key) {
  try {
    storage.removeItem(key);

    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      error: "Ошибка удаления: " + error.message
    };
  }
}