import {
  demoTasks,
  variantNumber,
  variantTheme,
  variantTasks,
  variantNewPriority,
} from "./data.js";
import {
  addTask,
  findTaskById,
  getPendingTasks,
  getTaskStats,
  getTaskTitles,
  removeTask,
  renameTask,
  setTaskCompleted,
} from "./task-service.js";

function showStats(label, tasks) {
  const { total, completed, pending, progress } = getTaskStats(tasks);
  console.log(`[${label}] Всего: ${total}; выполнено: ${completed}; осталось: ${pending}`);
  if (total === 0) {
    console.log("Задач пока нет");
  } else {
    console.log(`Прогресс: ${progress.toFixed(1)}%`);
  }
}

function apply(current, result, description) {
  if (result.ok) {
    console.log(`OK: ${description}`);
    return result.tasks;
  }
  console.error(`Отказ (${description}): ${result.error}`);
  return current;
}

function runScenario(title, initial, steps) {
  console.log(`\n===== ${title} =====`);
  const before = JSON.stringify(initial);
  let current = initial;

  console.log("Названия:", getTaskTitles(current));
  console.log("Невыполненные id:", getPendingTasks(current).map((t) => t.id));
  showStats("исходный набор", current);

  for (const step of steps) {
    const prev = current;
    current = apply(current, step.run(current), step.text);
    if (step.expectFail) {
      console.log("Состояние не изменилось:", current === prev);
    } else {
      showStats(step.text, current);
    }
  }

  console.log("Итоговые id:", current.map((t) => t.id));
  console.log("Итоговые задачи:", current);
  console.log("Исходный набор сохранён:", JSON.stringify(initial) === before);
  return current;
}

runScenario("ОБЩИЙ СЦЕНАРИЙ (demoTasks)", demoTasks, [
  { text: "добавлена id=20", run: (t) => addTask(t, 20, "Добавить проверку", "high") },
  { text: "выполнена id=4", run: (t) => setTaskCompleted(t, 4, true) },
  { text: "переименована id=10", run: (t) => renameTask(t, 10, "Подготовить инструкцию запуска") },
  { text: "удалена id=7", run: (t) => removeTask(t, 7) },
  { text: "повторное добавление id=20", expectFail: true, run: (t) => addTask(t, 20, "Дубликат") },
]);

console.log("\nПоиск id=4 в demoTasks:", findTaskById(demoTasks, 4));

console.log(`\nВариант ${variantNumber}: ${variantTheme}`);
runScenario(`ВАРИАНТ ${variantNumber}`, variantTasks, [
  { text: "добавлена id=80", run: (t) => addTask(t, 80, "Дополнительная задача варианта", variantNewPriority) },
  { text: "выполнена id=11", run: (t) => setTaskCompleted(t, 11, true) },
  { text: "переименована id=23", run: (t) => renameTask(t, 23, "Уточнённая задача варианта") },
  { text: "удалена id=37", run: (t) => removeTask(t, 37) },
  { text: "повторное добавление id=80", expectFail: true, run: (t) => addTask(t, 80, "Дубликат") },
]);