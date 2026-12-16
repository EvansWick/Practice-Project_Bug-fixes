const { TaskModel } = require('../models');

// Бібліотека для генерації помилок
const createError = require('http-errors');

module.exports.getTasks = (req, res, next) => {
  const { page, results } = req.pagination;
  const response = TaskModel.getAllTasks(page, results);
  res.status(200).send(response);
};
module.exports.getTask = (req, res, next) => {
  // const response = TaskModel.getTaskById(req.params.id);
  const response = TaskModel.getTaskById(Number(req.params.id));
  response
    ? res.status(200).send(response)
    : next(createError(404, 'Not found'));
};

module.exports.createTask = (req, res, next) => {
  res.status(201).send(TaskModel.createNewTask(req.body));
};

module.exports.updateTask = (req, res, next) => {
  // const response = TaskModel.updateTask(req.params.id, req.body);
  const response = TaskModel.updateTask(Number(req.params.id), req.body);

  // response ? res.status(200).send(response) : res.status(404).send('Not found');
  response
    ? res.status(200).send(response)
    : next(createError(404, 'Not found'));
};

module.exports.deleteTask = (req, res, next) => {
  // const response = TaskModel.deleteTask(req.params.id);
  const response = TaskModel.deleteTask(Number(req.params.id));
  response
    ? res.status(200).send(response)
    : next(createError(404, 'Not found'));
};
