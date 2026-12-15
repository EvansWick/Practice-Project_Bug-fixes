const express = require('express');
const { tasksController } = require('./controllers');
const {validation} = require('./middleware')

const app = express();
app.use(express.json());

app.get(
  '/',
  (_, res, next) => {
    console.log('handler 1: ');
    next();
  },
  (req, res, next) => {
    console.log('handler 2: ');

    res.status(200).send(`Nice to meet you`);
  }
);

app.get('/tasks', tasksController.getTasks);
app.get('/tasks/:id', tasksController.getTask);
app.post('/tasks', validation.validateTaskOnCreate, tasksController.createTask);
app.patch('/tasks/:id', validation.validateTaskOnUpdate, tasksController.updateTask);
app.delete('/tasks/:id', tasksController.deleteTask);

module.exports = app;
