export function validateTaskDraft(draft, tasks, editingId = null) {
  const errors = {};

  let id;

  if (editingId === null) {
    if (
      draft.id === "" ||
      draft.id === null ||
      draft.id === undefined
    ) {
      errors.id = "Введите id задачи";
    } else {
      id = Number(draft.id);

      if (!Number.isSafeInteger(id) || id <= 0) {
        errors.id = "Id должен быть положительным целым числом";
      } else if (tasks.some(task => task.id === id)) {
        errors.id = "Задача с таким id уже существует";
      }
    }
  } else {
    id = editingId;

    if (
      !Number.isSafeInteger(id) ||
      id <= 0 ||
      !tasks.some(task => task.id === id)
    ) {
      errors.id = "Редактируемая задача не найдена";
    }
  }

  const title = typeof draft.title === "string" ? draft.title.trim() : "";

  if (typeof draft.title !== "string") {
    errors.title = "Название должно быть строкой";
  } else if (title.length === 0) {
    errors.title = "Введите название задачи";
  } else if (title.length > 100) {
    errors.title = "Название не должно превышать 100 символов";
  }

  const priority = draft.priority;

  if (!["low", "medium", "high"].includes(priority)) {
    errors.priority = "Выберите корректный приоритет";
  }

  if (Object.keys(errors).length > 0) {
    return {
      ok: false,
      errors
    };
  }


  return {
    ok: true,
    value: {
      id,
      title,
      priority
    }
  };
}

const tasks = [];

const result1 = validateTaskDraft(
  {
    id: "20",
    title: " Изучить localStorage ",
    priority: "high",
  },
  tasks
);

const result2 = validateTaskDraft(
  {
    id: "20",
    title: "   ",
    priority: "high",
  },
  tasks
);

console.log("Проверка 1 — название с пробелами:");
console.log(result1);

console.log("Проверка 2 — название только из пробелов:");
console.log(result2);