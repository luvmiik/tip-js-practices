const PRIORITIES = ["low", "medium", "high"];

function isValidId(id) {
  return typeof id === "number" && Number.isSafeInteger(id) && id > 0;
}

function normalizeTitle(title) {
  if (typeof title !== "string") {
    return { ok: false, error: "Название должно быть строкой" };
  }
  const clean = title.trim();
  if (clean.length < 1 || clean.length > 100) {
    return { ok: false, error: "Длина названия после очистки должна быть от 1 до 100 символов" };
  }
  return { ok: true, title: clean };
}

function fail(error) {
  return { ok: false, error };
}

export function createTask(id, title, priority = "medium") {
  if (!isValidId(id)) {
    return fail("id должен быть положительным безопасным целым числом");
  }
  const normalized = normalizeTitle(title);
  if (!normalized.ok) {
    return normalized;
  }
  if (typeof priority !== "string" || !PRIORITIES.includes(priority)) {
    return fail("Приоритет должен быть одним из: low, medium, high");
  }
  return {
    ok: true,
    task: { id, title: normalized.title, completed: false, priority },
  };
}

export function findTaskById(tasks, id) {
  return tasks.find((task) => task.id === id);
}

export function getPendingTasks(tasks) {
  return tasks.filter((task) => task.completed === false);
}

export function getTaskTitles(tasks) {
  return tasks.map((task) => task.title);
}

export function getTaskStats(tasks) {
  const total = tasks.length;
  let completed = 0;
  for (const task of tasks) {
    if (task.completed === true) {
      completed += 1;
    }
  }
  const pending = total - completed;
  const progress = total > 0 ? (completed / total) * 100 : 0;
  return { total, completed, pending, progress };
}

export function addTask(tasks, id, title, priority = "medium") {
  const created = createTask(id, title, priority);
  if (!created.ok) {
    return created;
  }
  if (findTaskById(tasks, id) !== undefined) {
    return fail(`Задача с id = ${id} уже существует`);
  }
  return { ok: true, tasks: [...tasks, created.task] };
}

export function setTaskCompleted(tasks, id, completed) {
  if (!isValidId(id)) {
    return fail("id должен быть положительным безопасным целым числом");
  }
  if (typeof completed !== "boolean") {
    return fail("completed должен быть логическим значением true или false");
  }
  if (findTaskById(tasks, id) === undefined) {
    return fail(`Задача с id = ${id} не найдена`);
  }
  return {
    ok: true,
    tasks: tasks.map((task) => (task.id === id ? { ...task, completed } : task)),
  };
}

export function renameTask(tasks, id, title) {
  if (!isValidId(id)) {
    return fail("id должен быть положительным безопасным целым числом");
  }
  const normalized = normalizeTitle(title);
  if (!normalized.ok) {
    return normalized;
  }
  if (findTaskById(tasks, id) === undefined) {
    return fail(`Задача с id = ${id} не найдена`);
  }
  return {
    ok: true,
    tasks: tasks.map((task) =>
      task.id === id ? { ...task, title: normalized.title } : task
    ),
  };
}

export function removeTask(tasks, id) {
  if (!isValidId(id)) {
    return fail("id должен быть положительным безопасным целым числом");
  }
  if (findTaskById(tasks, id) === undefined) {
    return fail(`Задача с id = ${id} не найдена`);
  }
  return { ok: true, tasks: tasks.filter((task) => task.id !== id) };
}

export function updateTask(tasks, id, title, priority) {
  if (!Number.isSafeInteger(id) || id <= 0) {
    return { ok: false, error: "Некорректный id задачи" };
  }

  const task = tasks.find(item => item.id === id);

  if (!task) {
    return { ok: false, error: "Задача не найдена" };
  }

  if (typeof title !== "string") {
    return { ok: false, error: "Название должно быть строкой" };
  }

  const normalizedTitle = title.trim();

  if (normalizedTitle.length === 0 || normalizedTitle.length > 100) {
    return { ok: false, error: "Название должно содержать от 1 до 100 символов" };
  }

  if (!["low", "medium", "high"].includes(priority)) {
    return { ok: false, error: "Некорректный приоритет" };
  }

  const updatedTasks = tasks.map(item =>
    item.id === id
      ? {
          ...item,
          title: normalizedTitle,
          priority
        }
      : item
  );

  return {
    ok: true,
    tasks: updatedTasks
  };
}