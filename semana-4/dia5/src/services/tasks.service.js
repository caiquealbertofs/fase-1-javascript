const { NotFoundError } = require("../errors");

const tasks = [
  { id: 1, title: "Buy milk", done: false, priority: "low" },
  {
    id: 2,
    title: "Write report",
    done: true,
    priority: "high",
    dueDate: "2026-12-31",
  },
];

let nextId = 3;

const listTasks = (filters = {}) =>
  tasks.filter((task) => {
    const matchesDone =
      filters.done === undefined || task.done === filters.done;
    const matchesPriority =
      filters.priority === undefined || task.priority === filters.priority;

    return matchesDone && matchesPriority;
  });

const getTaskById = (id) => {
  const foundTask = tasks.find((candidate) => {
    return candidate.id === id;
  });
  if (foundTask === undefined) {
    throw new NotFoundError("task not found");
  }

  return foundTask;
};

const createTask = (data) => {
  const newTask = {
    ...data,
    id: nextId,
  };
  tasks.push(newTask);
  nextId += 1;

  return newTask;
};

const updateTask = (id, data) => {
  const existingTask = getTaskById(id);
  const taskIndex = tasks.indexOf(existingTask);
  const updatedTask = {
    ...data,
    id: existingTask.id,
  };
  tasks[taskIndex] = updatedTask;

  return updatedTask;
};

const deleteTask = (id) => {
  const existingTask = getTaskById(id);
  const taskIndex = tasks.indexOf(existingTask);
  tasks.splice(taskIndex, 1);
};

const completeTask = (id) => {
  const existingTask = getTaskById(id);
  existingTask.done = true;

  return existingTask;
};

const getTaskStats = () => {
  return tasks.reduce(
    (stats, task) => {
      stats.total++;

      if (task.done) {
        stats.done++;
      } else {
        stats.pending++;
      }

      if (task.priority === "low") {
        stats.byPriority.low++;
      } else if (task.priority === "medium") {
        stats.byPriority.medium++;
      } else {
        stats.byPriority.high++;
      }

      return stats;
    },
    {
      total: 0,
      done: 0,
      pending: 0,
      byPriority: {
        low: 0,
        medium: 0,
        high: 0,
      },
    },
  );
};

module.exports = {
  listTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  completeTask,
  getTaskStats,
};
