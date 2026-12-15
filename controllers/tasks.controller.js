const { TaskModel } = require('../models');

module.exports.getTasks = (req, res) => {
  const response = TaskModel.getAllTasks();
  res.status(200).send(response);
};
module.exports.getTask = (req, res) => {
  const response = TaskModel.getTaskById(req.params.id);
  response ? res.status(200).send(response) : res.status(404).send('Not found');
};

module.exports.createTask = (req, res) => {
  res.status(201).send(TaskModel.createNewTask(req.body));
};

module.exports.updateTask = (req, res) => {
  const response = TaskModel.updateTask(req.params.id, req.body);

  response ? res.status(200).send(response) : res.status(404).send('Not found');
};

module.exports.deleteTask = (req, res) => {
  const response = TaskModel.deleteTask(req.params.id);
  response ? res.status(200).send(response) : res.status(404).send('Not found');
};
