const tasksService = require("../services/tasks.service");
const { taskSchema, taskQuerySchema } = require("../schemas");
const { ValidationError } = require("../errors");
const { z } = require("zod");

const validate = (schema, data) => {
  const result = schema.safeParse(data);

  if (result.success === false) {
    throw new ValidationError(result.error.issues[0].message);
  }

  return result.data;
};

const parseId = (value) => {
  const result = z.coerce.number().int().positive().safeParse(value);
  if (result.success === false) {
    throw new ValidationError("id must be a positive integer");
  }

  return result.data;
};

const tasksController = {
  list: (req, res) => {
    const query = validate(taskQuerySchema, req.query);
    const filters = {
      ...query,
      done: query.done === undefined ? undefined : query.done === "true",
    };
    const tasks = tasksService.listTasks(filters);

    return res.status(200).json(tasks);
  },
  getById: (req, res) => {
    const id = parseId(req.params.id);
    const task = tasksService.getTaskById(id);

    return res.status(200).json(task);
  },
  create: (req, res) => {
    const data = validate(taskSchema, req.body ?? {});
    const newTask = tasksService.createTask(data);

    return res.status(201).json(newTask);
  },
  update: (req, res) => {
    const id = parseId(req.params.id);
    tasksService.getTaskById(id);
    const dataValidated = validate(taskSchema, req.body ?? {});
    const taskUpdated = tasksService.updateTask(id, dataValidated);

    return res.status(200).json(taskUpdated);
  },
  remove: (req, res) => {
    const id = parseId(req.params.id);
    tasksService.deleteTask(id);

    return res.status(204).send();
  },
  complete: (req, res) => {
    const id = parseId(req.params.id);
    const task = tasksService.completeTask(id);

    return res.status(200).json(task);
  },
  stats: (req, res) => {
    const resultStats = tasksService.getTaskStats();

    return res.status(200).json(resultStats);
  },
};

module.exports = tasksController;
