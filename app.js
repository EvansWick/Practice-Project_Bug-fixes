const express = require('express');
const { tasksController } = require('./controllers');
const { validation, errorHandlers, pagination } = require('./middleware');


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

app.get('/tasks',pagination.paginateMiddleware, tasksController.getTasks);
app.get('/tasks/:id', tasksController.getTask);
app.post('/tasks', validation.validateTaskOnCreate, tasksController.createTask);
app.patch(
  '/tasks/:id',
  validation.validateTaskOnUpdate,
  tasksController.updateTask
);
app.delete('/tasks/:id', tasksController.deleteTask);

// middleware який спрацьовує коли next повертається З ПОМИЛКОЮ
// Важливо розташовувати вВ КІНЦІ всіх ендпоінтів
// Експрес визначає його як помилковий, якщо в ньому колбек З 4 ПАРАМЕТРАМИ
// Тому спочатку спрацьовує мідлвар на ендпоїнті і якщо там помилка - 
// то перенаправляє сюди V а тут вони так само через next
app.use(errorHandlers.validationErrorHandler, errorHandlers.errorsHandler);

module.exports = app;
