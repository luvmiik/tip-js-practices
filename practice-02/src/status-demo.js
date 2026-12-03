const demoTasks = [
  { id: 1, title: "Изучить функции", completed: true, priority: "medium" },
  { id: 4, title: "Подготовить модель задач", completed: false, priority: "high" },
  { id: 7, title: "Проверить методы массивов", completed: false, priority: "low" },
  { id: 10, title: "Оформить README", completed: true, priority: "medium" },
];
function isValidId(id) {
  return typeof id === "number" && Number.isSafeInteger(id) && id > 0;
}

function findTaskById(tasks, id) {
  return tasks.find((task) => task.id === id);
}

function setTaskCompleted(tasks, id, completed) {
  if (!isValidId(id)) {
    return { ok: false, error: "id должен быть положительным безопасным целым числом" };
  }
  if (typeof completed !== "boolean") {
    return { ok: false, error: "completed должен быть true или false" };
  }
  if (findTaskById(tasks, id) === undefined) {
    return { ok: false, error: `Задача с id = ${id} не найдена` };
  }
  return {
    ok: true,
    tasks: tasks.map((task) => (task.id === id ? { ...task, completed } : task)),
  };
}

// Проверка 1: успех
const done = setTaskCompleted(demoTasks, 4, true);
console.log("Исходная id=4, completed:", findTaskById(demoTasks, 4).completed);
console.log("Новая id=4, completed:", findTaskById(done.tasks, 4).completed);

// Проверка 2: отказ
const missing = setTaskCompleted(demoTasks, 777, true);
console.log("Отказ:", missing);
console.log("demoTasks не изменён:", findTaskById(demoTasks, 4).completed === false);